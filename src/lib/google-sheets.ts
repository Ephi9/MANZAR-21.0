import { prisma } from '@/lib/db';

export interface LiveAttendeeRecord {
  userKey: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  status: string;
  checkInStatus: 'VALID' | 'CHECKED_IN' | 'REVOKED';
  checkedInAt?: string | null;
  registeredAt: string;
  lastUpdatedAt: string;
}

export interface FirstTimeResponseRecord {
  submissionId: string;
  userKey: string;
  submittedAt: string;
  name: string;
  email: string;
  phone: string;
  category: string;
}

export interface GoogleSheetsSyncPayload {
  action: 'SYNC_REGISTRATION' | 'BATCH_SYNC';
  timestamp: string;
  liveRecord?: LiveAttendeeRecord;
  firstTimeRecord?: FirstTimeResponseRecord | null;
  batch?: {
    liveRecords: LiveAttendeeRecord[];
    firstTimeRecords: FirstTimeResponseRecord[];
  };
}

/**
 * Retrieves the configured Google Sheet webhook URL from environment variables
 * or database SiteContent setting.
 */
export async function getGoogleSheetWebhookUrl(): Promise<string | null> {
  if (process.env.NODE_ENV !== 'production' || process.env.MANZAR_ALLOW_REMOTE_WRITES !== 'true') return null;
  // 1. Check environment variable first
  if (process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim()) {
    return process.env.GOOGLE_SHEET_WEBHOOK_URL.trim();
  }

  // 2. Check database SiteContent setting
  try {
    const config = await prisma.siteContent.findUnique({
      where: { key: 'google_sheets_config' },
    });
    if (config && typeof config.value === 'object' && config.value !== null) {
      const val = config.value as Record<string, any>;
      if (typeof val.webhookUrl === 'string' && val.webhookUrl.trim()) {
        return val.webhookUrl.trim();
      }
    }
  } catch {
    // Graceful fallback if database lookup fails
  }

  return null;
}

/**
 * Sends a real-time event sync to Google Sheets via Google Apps Script Webhook.
 * Updates the dynamic adaptive 'Live_Attendees' tab and permanently appends
 * the immutable initial response to 'First_Time_Responses'.
 */
export async function syncRegistrationToGoogleSheets(
  liveRecord: LiveAttendeeRecord,
  firstTimeRecord?: FirstTimeResponseRecord | null
): Promise<{ success: boolean; message?: string }> {
  try {
    const webhookUrl = await getGoogleSheetWebhookUrl();
    if (!webhookUrl) {
      // Webhook not configured; live feed endpoints (/api/sheets/live) remain available
      return { success: true, message: 'Google Sheets webhook URL not configured. Live feed endpoint active.' };
    }

    const payload: GoogleSheetsSyncPayload = {
      action: 'SYNC_REGISTRATION',
      timestamp: new Date().toISOString(),
      liveRecord,
      firstTimeRecord: firstTimeRecord || null,
    };

    // Asynchronously dispatch payload to Google Apps Script Webhook
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      // Set short timeout so slow sheets never block user registration response
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      return { success: true, message: 'Successfully synced to Google Sheets in real-time.' };
    } else {
      const errText = await res.text().catch(() => 'Unknown error');
      console.warn('Google Sheets Webhook non-200 response:', res.status, errText);
      return { success: false, message: `Google Sheets returned status ${res.status}` };
    }
  } catch (err: any) {
    console.warn('Google Sheets Webhook delivery notice (offline/non-blocking):', err.message);
    return { success: false, message: err.message };
  }
}

/**
 * Syncs all existing database registrations to Google Sheets in a single batch.
 */
export async function syncAllRegistrationsToGoogleSheets(): Promise<{
  success: boolean;
  syncedCount: number;
  message: string;
}> {
  try {
    const registrations = await prisma.registration.findMany({
      include: {
        user: true,
        event: true,
        tickets: true,
      },
      orderBy: { createdAt: 'asc' },
    });

    // Query all initial submissions recorded in AuditLog
    const auditEntries = await prisma.auditLog.findMany({
      where: { entity: 'FirstTimeRegistration', action: 'INITIAL_SUBMISSION' },
      orderBy: { createdAt: 'asc' },
    });

    const liveRecords: LiveAttendeeRecord[] = registrations.map((reg) => {
      const ticket = reg.tickets?.[0];
      const userKey = ticket?.ticketCode || `MNZ21-${reg.id.slice(0, 6).toUpperCase()}`;
      return {
        userKey,
        name: reg.user.name,
        email: reg.user.email,
        phone: reg.user.phone || '',
        category: reg.user.college,
        status: reg.status,
        checkInStatus: (ticket?.status as any) || 'VALID',
        checkedInAt: ticket?.checkedInAt ? ticket.checkedInAt.toISOString() : '',
        registeredAt: reg.createdAt.toISOString(),
        lastUpdatedAt: reg.updatedAt.toISOString(),
      };
    });

    const firstTimeRecords: FirstTimeResponseRecord[] = [];

    // Map audit logs or fallback to earliest registration timestamp
    for (const reg of registrations) {
      const ticket = reg.tickets?.[0];
      const userKey = ticket?.ticketCode || `MNZ21-${reg.id.slice(0, 6).toUpperCase()}`;
      const log = auditEntries.find((a) => a.entityId === reg.id);

      if (log && log.newValues && typeof log.newValues === 'object') {
        const val = log.newValues as Record<string, any>;
        firstTimeRecords.push({
          submissionId: val.submissionId || `SUB-${userKey}`,
          userKey,
          submittedAt: log.createdAt.toISOString(),
          name: val.name || reg.user.name,
          email: val.email || reg.user.email,
          phone: val.phone || reg.user.phone || '',
          category: val.category || reg.user.college,
        });
      } else {
        // Earliest registered record is the first-time response
        firstTimeRecords.push({
          submissionId: `SUB-${userKey}`,
          userKey,
          submittedAt: reg.createdAt.toISOString(),
          name: reg.user.name,
          email: reg.user.email,
          phone: reg.user.phone || '',
          category: reg.user.college,
        });
      }
    }

    const webhookUrl = await getGoogleSheetWebhookUrl();
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'BATCH_SYNC',
          timestamp: new Date().toISOString(),
          batch: {
            liveRecords,
            firstTimeRecords,
          },
        }),
        signal: AbortSignal.timeout(12000),
      }).catch((e) => console.warn('Batch webhook notice:', e.message));
    }

    return {
      success: true,
      syncedCount: liveRecords.length,
      message: `Compiled ${liveRecords.length} live records and ${firstTimeRecords.length} initial responses.`,
    };
  } catch (err: any) {
    return {
      success: false,
      syncedCount: 0,
      message: err.message || 'Batch sync failed.',
    };
  }
}

/**
 * Returns the ready-to-paste Google Apps Script code for Google Sheets.
 */
export function getGoogleAppsScriptTemplate(): string {
  return `/**
 * MANZAR 21.0 — Real-Time Live Google Sheets Sync Script
 *
 * HOW TO INSTALL:
 * 1. Open your Google Sheet.
 * 2. Click "Extensions" > "Apps Script".
 * 3. Delete any default code, paste this entire script, and click "Save" (Floppy icon).
 * 4. Click "Deploy" > "New deployment".
 * 5. Select type: "Web app".
 * 6. Execute as: "Me", Who has access: "Anyone".
 * 7. Click "Deploy", authorize access, and copy the Web App URL.
 * 8. Paste the Web App URL into your MANZAR Admin Settings or GOOGLE_SHEET_WEBHOOK_URL.
 */

function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // Tab 1: Live Attendees (Dynamic Adaptive Sheet with Real-Time Updates)
  var liveSheet = ss.getSheetByName("Live_Attendees");
  if (!liveSheet) {
    liveSheet = ss.insertSheet("Live_Attendees", 0);
    var liveHeaders = [
      "User Key", "Name", "Email", "Phone", "Category", 
      "Status", "Check-In Status", "Checked-In Time", 
      "Registered At", "Last Updated At"
    ];
    liveSheet.getRange(1, 1, 1, liveHeaders.length).setValues([liveHeaders]);
    liveSheet.getRange(1, 1, 1, liveHeaders.length)
      .setBackground("#1e293b")
      .setFontColor("#f8fafc")
      .setFontWeight("bold");
    liveSheet.setFrozenRows(1);
  }

  // Tab 2: First-Time Responses (Secondary Copy Sheet - Strictly Immutable)
  var initialSheet = ss.getSheetByName("First_Time_Responses");
  if (!initialSheet) {
    initialSheet = ss.insertSheet("First_Time_Responses", 1);
    var initialHeaders = [
      "Submission ID", "User Key", "Submitted Timestamp", 
      "Initial Name", "Initial Email", "Initial Phone", "Selected Category"
    ];
    initialSheet.getRange(1, 1, 1, initialHeaders.length).setValues([initialHeaders]);
    initialSheet.getRange(1, 1, 1, initialHeaders.length)
      .setBackground("#0f172a")
      .setFontColor("#fbbf24")
      .setFontWeight("bold");
    initialSheet.setFrozenRows(1);
  }
}

function doPost(e) {
  try {
    setupSheets();
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var liveSheet = ss.getSheetByName("Live_Attendees");
    var initialSheet = ss.getSheetByName("First_Time_Responses");

    var data = JSON.parse(e.postData.contents);
    var action = data.action;

    // 1. Single Registration Live Upsert + Secondary Initial Append
    if (action === "SYNC_REGISTRATION") {
      var live = data.liveRecord;
      var initial = data.firstTimeRecord;

      if (live) {
        // Look for existing userKey in Column A of Live_Attendees
        var liveData = liveSheet.getDataRange().getValues();
        var existingRowIndex = -1;
        for (var r = 1; r < liveData.length; r++) {
          if (String(liveData[r][0]).trim() === String(live.userKey).trim()) {
            existingRowIndex = r + 1;
            break;
          }
        }

        var liveRow = [
          live.userKey,
          live.name,
          live.email,
          live.phone,
          live.category,
          live.status,
          live.checkInStatus,
          live.checkedInAt || "",
          live.registeredAt,
          live.lastUpdatedAt
        ];

        if (existingRowIndex > 0) {
          // Dynamic adaptive update in real-time
          liveSheet.getRange(existingRowIndex, 1, 1, liveRow.length).setValues([liveRow]);
        } else {
          // New attendee row
          liveSheet.appendRow(liveRow);
        }
      }

      // If initial submission, append to secondary copy sheet (strictly once)
      if (initial) {
        var initialRow = [
          initial.submissionId,
          initial.userKey,
          initial.submittedAt,
          initial.name,
          initial.email,
          initial.phone,
          initial.category
        ];
        initialSheet.appendRow(initialRow);
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Synchronized live attendee and recorded initial response."
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // 2. Batch Sync All
    if (action === "BATCH_SYNC" && data.batch) {
      if (data.batch.liveRecords && data.batch.liveRecords.length > 0) {
        // Clear existing rows (keep header)
        if (liveSheet.getLastRow() > 1) {
          liveSheet.getRange(2, 1, liveSheet.getLastRow() - 1, 10).clearContent();
        }
        var rows = data.batch.liveRecords.map(function(l) {
          return [l.userKey, l.name, l.email, l.phone, l.category, l.status, l.checkInStatus, l.checkedInAt || "", l.registeredAt, l.lastUpdatedAt];
        });
        liveSheet.getRange(2, 1, rows.length, 10).setValues(rows);
      }

      if (data.batch.firstTimeRecords && data.batch.firstTimeRecords.length > 0) {
        if (initialSheet.getLastRow() > 1) {
          initialSheet.getRange(2, 1, initialSheet.getLastRow() - 1, 7).clearContent();
        }
        var initRows = data.batch.firstTimeRecords.map(function(i) {
          return [i.submissionId, i.userKey, i.submittedAt, i.name, i.email, i.phone, i.category];
        });
        initialSheet.getRange(2, 1, initRows.length, 7).setValues(initRows);
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Batch sync complete."
      })).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "ignored" })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  setupSheets();
  return ContentService.createTextOutput("MANZAR 21.0 Google Sheets Webhook is active and healthy!").setMimeType(ContentService.MimeType.TEXT);
}
`;
}
