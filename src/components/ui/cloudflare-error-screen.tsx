/**
 * Fake Cloudflare Error Screen
 * Renders a pixel-accurate replica of the Cloudflare 522 "Connection timed out" page.
 * Controlled via the `maintenance_cloudflare` SiteContent key in the database.
 */
export function CloudflareErrorScreen() {
  const rayId = generateRayId();
  const timestamp = new Date().toUTCString();

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>522 Connection timed out | manzar.ict.ac.in</title>
        <style>{styles}</style>
      </head>
      <body>
        <div id="cf-wrapper">
          <div id="cf-error-details" className="p-0">
            {/* Header */}
            <header className="cf-error-overview">
              <span id="cf-bubbles">
                <span className="bubbles"></span>
                <span className="bubbles"></span>
                <span className="bubbles"></span>
              </span>
              <h1 data-translate="error" id="cf-error-code">
                <span className="cf-error-type" data-cf-error-type="cf_522">
                  Error
                </span>
                <span className="cf-error-code">522</span>
              </h1>
              <div id="cf-error-string" data-translate="error_desc">
                Connection timed out
              </div>
              <div id="cf-error-details-section">
                <div id="cf-cloudbits-wrapper">
                  <div id="cf-cloudbits"></div>
                </div>
                <div id="cf-error-details-wrap">
                  <div className="cf-error-meta">
                    <span>manzar.ict.ac.in</span>
                  </div>
                  <div className="cf-error-meta">
                    <span>Cloudflare</span>
                    <span>Working</span>
                    <span>Host</span>
                    <span>Error</span>
                  </div>
                  <div className="cf-error-meta">
                    <div id="cf-ping">
                      <span className="ping-dot active"></span>
                      <span className="ping-dot active"></span>
                      <span className="ping-dot error"></span>
                    </div>
                  </div>
                </div>
              </div>
            </header>

            {/* Body */}
            <section>
              <div className="cf-wrapper cf-header">
                <div className="cf-error-details-wrapper">
                  <div className="cf-column cf-first-column">
                    <div className="cf-error-details-heading">What happened?</div>
                    <p>
                      The initial connection between Cloudflare&apos;s network and the origin web server
                      timed out. As a result, the web page can not be displayed.
                    </p>
                  </div>
                  <div className="cf-column">
                    <div className="cf-error-details-heading">What can I do?</div>
                    <p>
                      <strong>If you&apos;re a visitor of this website:</strong> Please try again in a
                      few minutes.
                    </p>
                    <p>
                      <strong>If you&apos;re the owner of this website:</strong> Contact your hosting
                      provider letting them know your web server is not completing requests. An
                      additional troubleshooting information can be provided.{' '}
                      <a href="https://support.cloudflare.com/hc/en-us/articles/203684800-2XX-Errors">
                        Error 522 Ray ID
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <div className="cf-error-footer" id="cf-footer">
              <p>
                <span className="cf-footer-item">Cloudflare Ray ID: <strong>{rayId}</strong></span>
                <span className="cf-footer-separator">&bull;</span>
                <span className="cf-footer-item">
                  <strong>Your IP:</strong> Masked for privacy
                </span>
                <span className="cf-footer-separator">&bull;</span>
                <span className="cf-footer-item">
                  <strong>Performance &amp; security by</strong>{' '}
                  <a rel="noopener noreferrer" href="https://www.cloudflare.com?utm_source=errorpage&utm_medium=display&utm_campaign=cf_error_page">
                    Cloudflare
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}

/** Generate a realistic-looking Cloudflare Ray ID */
function generateRayId() {
  const chars = '0123456789abcdef';
  let rayId = '';
  for (let i = 0; i < 16; i++) {
    rayId += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${rayId.slice(0, 16)}-IAD`;
}

const styles = `
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: #f6f6f6;
  color: #404040;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  font-size: 14px;
  line-height: 1.6;
  min-height: 100vh;
}

a { color: #f38020; text-decoration: none; }
a:hover { text-decoration: underline; }

#cf-wrapper {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 16px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

#cf-error-details { flex: 1; display: flex; flex-direction: column; }

.cf-error-overview {
  background: #fff;
  border-bottom: 1px solid #e5e5e5;
  padding: 30px 0 20px;
  margin-bottom: 30px;
}

#cf-error-code {
  font-size: 48px;
  font-weight: 400;
  color: #404040;
  line-height: 1;
  margin-bottom: 6px;
}

.cf-error-type { margin-right: 8px; color: #737373; }
.cf-error-code { color: #404040; }

#cf-error-string {
  font-size: 20px;
  color: #404040;
  margin-bottom: 20px;
}

/* Animated bubbles */
#cf-bubbles {
  float: right;
  display: flex;
  gap: 6px;
  align-items: flex-end;
  height: 60px;
  margin-top: -10px;
}
.bubbles {
  width: 18px;
  border-radius: 4px;
  background: #f38020;
  opacity: 0.6;
  animation: bubble 1.4s ease-in-out infinite;
}
.bubbles:nth-child(1) { height: 20px; animation-delay: 0s; }
.bubbles:nth-child(2) { height: 35px; animation-delay: 0.2s; }
.bubbles:nth-child(3) { height: 50px; animation-delay: 0.4s; }

@keyframes bubble {
  0%, 100% { opacity: 0.4; transform: scaleY(0.8); }
  50%       { opacity: 1;   transform: scaleY(1); }
}

/* Connection diagram */
#cf-error-details-section {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid #e5e5e5;
}

.cf-error-meta {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #737373;
  text-align: center;
}

/* Ping dots (connection status) */
#cf-ping { display: flex; align-items: center; gap: 6px; }
.ping-dot {
  width: 14px; height: 14px;
  border-radius: 50%;
}
.ping-dot.active  { background: #21b352; }
.ping-dot.error   { background: #e84242; }

/* Main content */
.cf-wrapper { padding: 0; }
.cf-error-details-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  margin-bottom: 40px;
}

.cf-error-details-heading {
  font-size: 16px;
  font-weight: 600;
  color: #404040;
  margin-bottom: 12px;
}

p { margin-bottom: 10px; color: #666; font-size: 14px; }
p strong { color: #404040; }

/* Footer */
.cf-error-footer {
  border-top: 1px solid #e5e5e5;
  padding: 20px 0;
  margin-top: auto;
  color: #737373;
  font-size: 12px;
}
.cf-footer-item { margin-right: 8px; }
.cf-footer-separator { margin: 0 6px; color: #ccc; }

/* Responsive */
@media (max-width: 600px) {
  .cf-error-details-wrapper { grid-template-columns: 1fr; }
  #cf-error-code { font-size: 36px; }
  #cf-bubbles { display: none; }
}
`;

