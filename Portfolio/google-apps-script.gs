/**
 * FORETHINQ Portfolio — Contact Hub Inquiry Webhook
 * Deploy as a Web App (Execute as: Me, Who has access: Anyone).
 * Paste the resulting /exec URL into APPS_SCRIPT_WEBHOOK_URL in index.html.
 */

const SHEET_NAME = 'Inquiries';
const NOTIFY_EMAIL = 'forethinq@gmail.com';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData && e.postData.contents ? e.postData.contents : '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Timestamp (UTC)',
        'Name',
        'Email',
        'Primary Service',
        'Starting Scope',
        'Message',
        'Source'
      ]);
      sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const timestamp = data.submittedAt || new Date().toISOString();
    const row = [
      timestamp,
      data.name || '',
      data.email || '',
      data.service || '',
      data.scope || '',
      data.message || '',
      data.source || 'FORETHINQ Portfolio'
    ];
    sheet.appendRow(row);

    // Send instant email alert to FORETHINQ inbox
    if (NOTIFY_EMAIL) {
      const subject = `[FORETHINQ Inquiry] ${data.service || 'New Project'} — ${data.name || 'Prospect'}`;
      const body = [
        `New inquiry received from the FORETHINQ website:`,
        ``,
        `Name: ${data.name || '-'}`,
        `Email: ${data.email || '-'}`,
        `Service: ${data.service || '-'}`,
        `Preferred Scope: ${data.scope || '-'}`,
        `Submitted: ${timestamp}`,
        ``,
        `Message:`,
        `${data.message || '-'}`
      ].join('\n');

      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: data.email || NOTIFY_EMAIL,
        subject: subject,
        body: body
      });
    }

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', service: 'FORETHINQ Inquiry Webhook' }))
    .setMimeType(ContentService.MimeType.JSON);
}
