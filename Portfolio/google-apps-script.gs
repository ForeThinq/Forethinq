/**
 * FORETHINQ Portfolio — Contact Hub Inquiry Webhook (v4, 2026-12-20)
 * Deploy as a Web App (Execute as: Me, Who has access: Anyone).
 * Paste the resulting /exec URL into APPS_SCRIPT_WEBHOOK_URL in index.html.
 * Set SHEET_ID to the Inquiries spreadsheet ID before deploying.
 */

const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID';
const SHEET_NAME = 'Inquiries';
const NOTIFY_EMAIL = 'forethinq@gmail.com';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData && e.postData.contents ? e.postData.contents : '{}');

    // Honeypot: bots fill the hidden "website" field; humans never see it.
    if (data.website) {
      return jsonOut({ ok: true });
    }

    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim();
    if (!name || !email) {
      return jsonOut({ ok: false, error: 'missing name or email' });
    }

    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME);
    const now = new Date();

    // Duplicate guard: same email + message within 5 minutes is dropped.
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const recent = sheet.getRange(Math.max(2, lastRow - 20), 1, Math.min(20, lastRow - 1), 6).getValues();
      for (const row of recent) {
        const ageMs = now - new Date(row[0]);
        if (row[2] === email && row[5] === String(data.message || '') && ageMs < 5 * 60 * 1000) {
          return jsonOut({ ok: true, duplicate: true });
        }
      }
    }

    const followUp = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    sheet.appendRow([
      now.toISOString(),
      name,
      email,
      String(data.service || ''),
      String(data.scope || ''),
      String(data.message || ''),
      String(data.source || 'website'),
      'New',
      '',
      followUp.toISOString()
    ]);

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: '[FORETHINQ Inquiry] ' + String(data.service || 'website') + ' — ' + name,
      body: [
        'Name: ' + name,
        'Email: ' + email,
        'Service: ' + String(data.service || ''),
        'Scope: ' + String(data.scope || ''),
        '',
        String(data.message || '')
      ].join('\n')
    });

    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
