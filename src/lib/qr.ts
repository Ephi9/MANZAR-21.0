import 'server-only';
import crypto from 'crypto';
import QRCode from 'qrcode';
import { prisma } from './db';

export function generateQRToken() {
  return crypto.randomBytes(32).toString('hex');
}

export async function generateTicketQR(data: { ticketCode: string; qrToken: string; eventTitle: string }) {
  const qrData = JSON.stringify({
    tc: data.ticketCode,
    qt: data.qrToken,
    ev: data.eventTitle
  });
  
  return QRCode.toDataURL(qrData, {
    errorCorrectionLevel: 'H',
    width: 400,
    margin: 2
  });
}

export async function verifyQRToken(token: string) {
  try {
    const ticket = await prisma.ticket.findUnique({
      where: { qrToken: token },
      include: {
        registration: {
          include: {
            user: { select: { name: true, email: true } },
            event: { select: { title: true, id: true } }
          }
        }
      }
    });
    
    if (!ticket) {
      return { success: false, error: 'Invalid QR token' };
    }
    
    if (ticket.status !== 'VALID') {
      return { success: false, error: 'Ticket is no longer valid' };
    }
    
    return { success: true, data: ticket };
  } catch (error) {
    return { success: false, error: 'Failed to verify ticket' };
  }
}
