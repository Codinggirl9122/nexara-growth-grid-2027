/**
 * NEXARA NETWORK – GROWTH GRID 2027
 * Google Apps Script Web App for private Google Sheets registration storage
 * and automatic confirmation emails.
 *
 * Deployment steps:
 * 1. Create a private Google Sheet and open Extensions -> Apps Script.
 * 2. Paste this code into Code.gs and save.
 * 3. (Optional) In Project Settings -> Script Properties, add REGISTRATION_SECRET
 *    matching APPS_SCRIPT_SECRET in Netlify.
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone (required for server-to-server POST from Netlify Function)
 * 5. Authorize Spreadsheet + Email permissions when prompted.
 * 6. Copy the Web App URL (ends with /exec) into Netlify env var GOOGLE_APPS_SCRIPT_URL.
 */

const SHEET_NAME = 'Registrations';
const REGISTRATION_CLOSED = true;

const HEADERS = [
  'Timestamp (IST)',
  'Registration ID',
  'Submission ID',
  'Full Name',
  'Mobile Number',
  'Email Address',
  'WhatsApp Number',
  'Company / Organization',
  'Designation',
  'City',
  'State',
  'Business Category',
  'Interested in Nexara 360',
  'Number of Attendees',
  'Additional Attendee Names',
  'How Did You Hear',
  'Business Requirements / Questions',
  'Consent Confirmed',
];

function escapeHtml_(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setBackground('#061B42')
      .setFontColor('#F5D98D')
      .setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function jsonOutput_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function findExistingBySubmissionId_(sheet, submissionId) {
  if (!submissionId) return null;
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return null;

  // Column 2 = Registration ID, Column 3 = Submission ID
  const ids = sheet.getRange(2, 2, lastRow - 1, 2).getValues();
  for (let i = 0; i < ids.length; i += 1) {
    if (String(ids[i][1]).trim() === submissionId) {
      return {
        registrationId: String(ids[i][0]).trim(),
      };
    }
  }
  return null;
}

function sendConfirmationEmail_(details) {
  const recipient = String(details.emailAddress || '').trim();
  if (!recipient) return false;

  const fullName = escapeHtml_(details.fullName);
  const regId = escapeHtml_(details.registrationId);
  const company = escapeHtml_(details.companyName || 'Individual Attendee');
  const attendeesCount = escapeHtml_(details.attendeesCount || '1');
  let additional = '';
  if (details.additionalAttendees) {
    additional =
      '<tr><td style="padding:0 0 6px;font-size:13px;line-height:1.5;color:#334155;"><strong>Reserved Seat Names:</strong> ' +
      fullName +
      ', ' +
      escapeHtml_(details.additionalAttendees) +
      '</td></tr>';
  }

  const subject =
    'Registration Confirmed: ' + regId + ' | NEXARA NETWORK – GROWTH GRID 2027';

  const plainBody =
    'Dear ' +
    details.fullName +
    ',\n\n' +
    'Thank you for registering for NEXARA NETWORK – GROWTH GRID 2027!\n' +
    'Your registration is officially confirmed, and we will be eagerly waiting to welcome you at the official launch of Nexara 360.\n\n' +
    'Registration ID: ' +
    details.registrationId +
    '\n' +
    'Event Date: 23 December 2026\n' +
    'Time: 10:00 AM – 5:00 PM\n' +
    'Venue: THE GAURS SAROVAR PREMIERE, Gaur City Club, GH-01, Sector 04, Greater Noida West, India, 201309\n' +
    'Attendees: ' +
    details.attendeesCount +
    '\n\n' +
    'For assistance, contact +91 991150 6677 or info@nexaranetwork.in.\n\n' +
    'Warm regards,\nNEXARA NETWORK\nTogether for a Stronger, Smarter Tomorrow.';

  const htmlBody =
    '<!DOCTYPE html>' +
    '<html lang="en">' +
    '<head>' +
    '<meta charset="UTF-8" />' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
    '<meta http-equiv="X-UA-Compatible" content="IE=edge" />' +
    '<title>' + subject + '</title>' +
    '<style type="text/css">' +
    'body, table, td, p, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }' +
    'table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; }' +
    'img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; max-width: 100% !important; }' +
    '.fluid-img { width: 100% !important; max-width: 100% !important; height: auto !important; }' +
    '@media only screen and (max-width: 600px) {' +
    '  .outer-wrap { padding: 16px 10px !important; }' +
    '  .container { width: 100% !important; max-width: 100% !important; }' +
    '  .card { width: 100% !important; border-radius: 14px !important; }' +
    '  .card-header { width: 100% !important; padding: 20px 16px !important; box-sizing: border-box !important; }' +
    '  .card-body { width: 100% !important; padding: 20px 16px !important; box-sizing: border-box !important; }' +
    '  .details-box { width: 100% !important; padding: 14px 14px !important; box-sizing: border-box !important; }' +
    '  .reg-id-box { width: 100% !important; padding: 14px 12px !important; box-sizing: border-box !important; }' +
    '  .reg-id-label { font-size: 10px !important; letter-spacing: 1px !important; white-space: nowrap !important; }' +
    '  .reg-id-code { font-size: 19px !important; letter-spacing: 1px !important; white-space: nowrap !important; word-break: keep-all !important; }' +
    '  h1, h2 { font-size: 22px !important; line-height: 1.3 !important; }' +
    '  p { font-size: 15px !important; line-height: 1.6 !important; }' +
    '  .lead-greeting { font-size: 18px !important; line-height: 1.35 !important; }' +
    '  .footer-cell { padding: 14px 16px !important; }' +
    '}' +
    '</style>' +
    '</head>' +
    '<body style="margin:0;padding:0;background-color:#F5F9FF;font-family:Arial,Helvetica,sans-serif;color:#061B42;width:100% !important;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#F5F9FF;margin:0;padding:0;">' +
    '<tr>' +
    '<td align="center" class="outer-wrap" style="padding:20px 12px;">' +
    '<table role="presentation" class="container" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;margin:0 auto;box-sizing:border-box;">' +
    '<tr>' +
    '<td style="padding:0;">' +
    '<table role="presentation" class="card" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#ffffff;border:1px solid #D9AA43;border-radius:18px;overflow:hidden;box-sizing:border-box;">' +
    /* Header */
    '<tr>' +
    '<td align="center" class="card-header" style="width:100%;box-sizing:border-box;background-color:#061B42;background-image:linear-gradient(135deg,#04122D,#061B42,#0755B8);padding:18px 20px 16px;text-align:center;border-bottom:3px solid #D9AA43;">' +
    '<img src="https://nexara-growth-grid-2027.info-nexaranetwork.workers.dev/nexara-logo.png" alt="NEXARA NETWORK" width="124" height="44" style="display:block;margin:0 auto 8px;width:124px !important;max-width:124px !important;height:44px !important;border:0;" />' +
    '<div style="margin:0;font-size:10px;line-height:1.3;letter-spacing:2.5px;text-transform:uppercase;color:#F5D98D;font-weight:bold;">PRESENTS</div>' +
    '<h1 style="margin:6px 0 4px;font-size:24px;line-height:1.25;color:#ffffff;letter-spacing:0.5px;font-weight:bold;">GROWTH GRID <span style="color:#F5D98D;">2027</span></h1>' +
    '<div style="margin:0;font-size:11px;line-height:1.3;letter-spacing:2px;color:#35A9F5;font-weight:bold;">BUILD &bull; GROW &bull; SCALE</div>' +
    '</td>' +
    '</tr>' +
    /* Body */
    '<tr>' +
    '<td class="card-body" style="width:100%;box-sizing:border-box;padding:26px 24px;background-color:#ffffff;color:#061B42;">' +
    '<p class="lead-greeting" style="margin:0 0 12px;font-size:18px;line-height:1.4;font-weight:bold;color:#061B42;">Dear ' +
    fullName +
    ',</p>' +
    '<p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#1e293b;">' +
    'Thank you for registering for <strong>NEXARA NETWORK – GROWTH GRID 2027</strong>. Your seat is officially confirmed, and we look forward to welcoming you as we unveil <strong>Nexara 360</strong> and shape tomorrow&rsquo;s digital ecosystem together.' +
    '</p>' +
    '<p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#0755B8;font-weight:bold;">' +
    'We will be eagerly waiting to host you at the event!' +
    '</p>' +
    /* Registration ID Box */
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-bottom:20px;box-sizing:border-box;">' +
    '<tr>' +
    '<td align="center" class="reg-id-box" style="width:100%;box-sizing:border-box;background-color:#061B42;border:1px solid #D9AA43;border-radius:12px;padding:16px 20px;text-align:center;">' +
    '<div class="reg-id-label" style="margin:0;font-size:11px;line-height:1.4;letter-spacing:1.5px;text-transform:uppercase;color:#F5D98D;white-space:nowrap;">Unique Registration ID</div>' +
    '<div class="reg-id-code" style="margin:6px 0 0;font-size:22px;line-height:1.3;font-weight:bold;letter-spacing:1px;color:#ffffff;font-family:\'Courier New\',Courier,monospace;white-space:nowrap;word-break:keep-all;">' +
    regId +
    '</div>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    /* Event Details Card */
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-bottom:18px;box-sizing:border-box;">' +
    '<tr>' +
    '<td class="details-box" style="width:100%;box-sizing:border-box;background-color:#F5F9FF;border-radius:12px;padding:16px 18px;border:1px solid #dbeafe;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;box-sizing:border-box;">' +
    '<tr><td style="padding:0 0 6px;font-size:13px;line-height:1.5;color:#334155;"><strong>Delegate:</strong> ' +
    fullName +
    ' (' +
    company +
    ')</td></tr>' +
    '<tr><td style="padding:0 0 6px;font-size:13px;line-height:1.5;color:#334155;"><strong>Seats Reserved:</strong> ' +
    attendeesCount +
    '</td></tr>' +
    additional +
    '<tr><td style="padding:6px 0 12px;"><div style="height:1px;line-height:1px;background-color:#cbd5e1;">&nbsp;</div></td></tr>' +
    '<tr><td style="padding:0 0 6px;font-size:13px;line-height:1.5;color:#061B42;"><strong>Date:</strong> 23 December 2026</td></tr>' +
    '<tr><td style="padding:0 0 6px;font-size:13px;line-height:1.5;color:#061B42;"><strong>Time:</strong> 10:00 AM &ndash; 5:00 PM</td></tr>' +
    '<tr><td style="padding:0;font-size:13px;line-height:1.5;color:#061B42;"><strong>Venue:</strong> THE GAURS SAROVAR PREMIERE, Gaur City Club, GH-01, Sector 04, Greater Noida West, India, 201309</td></tr>' +
    '</table>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '<p style="margin:0;font-size:12px;line-height:1.5;color:#475569;">' +
    'Need assistance? Reach us at <strong>+91 991150 6677</strong> or <a href="mailto:info@nexaranetwork.in" style="color:#0755B8;text-decoration:underline;">info@nexaranetwork.in</a>.' +
    '</p>' +
    '</td>' +
    '</tr>' +
    /* Footer */
    '<tr>' +
    '<td align="center" class="footer-cell" style="width:100%;box-sizing:border-box;background-color:#061B42;padding:14px 20px;text-align:center;color:#F5D98D;font-size:12px;line-height:1.4;">' +
    '<em>Together for a Stronger, Smarter Tomorrow.</em>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '</body>' +
    '</html>';

  MailApp.sendEmail({
    to: recipient,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: 'NEXARA NETWORK – Growth Grid 2027',
  });

  return true;
}

function testEmailPermission() {
  // Run this once from the Apps Script editor toolbar to authorize MailApp permissions.
  Logger.log('Remaining daily email quota: ' + MailApp.getRemainingDailyQuota());
}

const ITINERARY_IMAGE_URL =
  'https://nexara-growth-grid-2027.info-nexaranetwork.workers.dev/itinerary.jpg';

function getItineraryBlob_() {
  const res = UrlFetchApp.fetch(ITINERARY_IMAGE_URL);
  return res.getBlob().setName('Nexara-Growth-Grid-2027-Itinerary.jpg');
}

function sendItineraryEmailToDelegate_(details, itineraryBlob) {
  const recipient = String(details.emailAddress || '').trim();
  if (!recipient) return false;

  const rawName = String(details.fullName || '').trim() || 'Guest';
  const fullName = escapeHtml_(rawName);
  const companyRaw = String(details.companyName || '').trim();
  const company = companyRaw ? ' (' + escapeHtml_(companyRaw) + ')' : '';
  const regId = escapeHtml_(String(details.registrationId || '').trim());
  const attendeesCount = escapeHtml_(String(details.attendeesCount || '1').trim());
  const additionalRaw = String(details.additionalAttendees || '').trim();

  const subject = 'NEXARA NETWORK: GROWTH GRID 2027 – Event Itinerary';

  const seatNamesPlain = additionalRaw
    ? 'Reserved Seat Names: ' + rawName + ', ' + additionalRaw + '\n'
    : '';
  const regIdPlain = regId ? 'Registration ID: ' + details.registrationId + '\n' : '';

  const plainBody =
    'Dear ' +
    rawName +
    ',\n\n' +
    'Thank you for registering for NEXARA NETWORK – GROWTH GRID 2027. Your seat is confirmed, and we look forward to welcoming you as we unveil Nexara 360 together.\n\n' +
    'Please find the official event itinerary attached to this email so you can plan your day smoothly. We kindly request you to arrive by 9:30 AM for registration and keep your Unique QR Code Received via mail or whatsapp handy at the venue.\n\n' +
    'Event Details:\n\n' +
    'Delegate: ' +
    rawName +
    (companyRaw ? ' (' + companyRaw + ')' : '') +
    '\n' +
    'Seats Reserved: ' +
    String(details.attendeesCount || '1').trim() +
    '\n' +
    seatNamesPlain +
    regIdPlain +
    'Date: 23 December 2026\n' +
    'Venue: THE GAURS SAROVAR PREMIERE, Gaur City Club, GH-01, Sector 04, Greater Noida West, India, 201309\n\n' +
    'For any assistance, feel free to reach us at +91 991150 6677 or info@nexaranetwork.in\n\n' +
    'We look forward to hosting you!\n\n' +
    'Warm regards,\n' +
    'Team Nexara Network\n' +
    'Email: info@nexaranetwork.in\n' +
    'Contact: +91 9911506677\n' +
    'Connecting Networks. Empowering Futures.';

  let seatNamesRow = '';
  if (additionalRaw) {
    seatNamesRow =
      '<tr><td style="padding:0 0 6px;font-size:13px;line-height:1.5;color:#334155;"><strong>Reserved Seat Names:</strong> ' +
      fullName +
      ', ' +
      escapeHtml_(additionalRaw) +
      '</td></tr>';
  }

  let regIdRow = '';
  if (regId) {
    regIdRow =
      '<tr><td style="padding:0 0 6px;font-size:13px;line-height:1.5;color:#061B42;"><strong>Registration ID:</strong> <span style="font-family:\'Courier New\',Courier,monospace;font-weight:bold;color:#0755B8;white-space:nowrap;">' +
      regId +
      '</span></td></tr>';
  }

  const htmlBody =
    '<!DOCTYPE html>' +
    '<html lang="en">' +
    '<head>' +
    '<meta charset="UTF-8" />' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
    '<meta http-equiv="X-UA-Compatible" content="IE=edge" />' +
    '<title>' + subject + '</title>' +
    '<style type="text/css">' +
    'body, table, td, p, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }' +
    'table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; }' +
    'img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; max-width: 100% !important; }' +
    '.fluid-img { width: 100% !important; max-width: 100% !important; height: auto !important; }' +
    '@media only screen and (max-width: 600px) {' +
    '  .outer-wrap { padding: 14px 10px !important; }' +
    '  .container { width: 100% !important; max-width: 100% !important; }' +
    '  .card { width: 100% !important; border-radius: 14px !important; }' +
    '  .card-header { width: 100% !important; padding: 16px 14px !important; box-sizing: border-box !important; }' +
    '  .card-body { width: 100% !important; padding: 18px 16px !important; box-sizing: border-box !important; }' +
    '  .details-box { width: 100% !important; padding: 12px 14px !important; box-sizing: border-box !important; }' +
    '  h1, h2 { font-size: 21px !important; line-height: 1.3 !important; }' +
    '  p { font-size: 14.5px !important; line-height: 1.55 !important; }' +
    '  .lead-greeting { font-size: 17px !important; line-height: 1.35 !important; }' +
    '  .footer-cell { padding: 12px 16px !important; }' +
    '}' +
    '</style>' +
    '</head>' +
    '<body style="margin:0;padding:0;background-color:#F5F9FF;font-family:Arial,Helvetica,sans-serif;color:#061B42;width:100% !important;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#F5F9FF;margin:0;padding:0;">' +
    '<tr>' +
    '<td align="center" class="outer-wrap" style="padding:14px 12px;">' +
    '<table role="presentation" class="container" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px;margin:0 auto;box-sizing:border-box;">' +
    '<tr>' +
    '<td style="padding:0;">' +
    '<table role="presentation" class="card" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#ffffff;border:1px solid #D9AA43;border-radius:16px;overflow:hidden;box-sizing:border-box;">' +
    '<tr>' +
    '<td align="center" class="card-header" style="width:100%;box-sizing:border-box;background-color:#061B42;background-image:linear-gradient(135deg,#04122D,#061B42,#0755B8);padding:16px 20px 14px;text-align:center;border-bottom:3px solid #D9AA43;">' +
    '<img src="https://nexara-growth-grid-2027.info-nexaranetwork.workers.dev/nexara-logo.png" alt="NEXARA NETWORK" width="118" height="42" style="display:block;margin:0 auto 6px;width:118px !important;max-width:118px !important;height:42px !important;border:0;" />' +
    '<div style="margin:0;font-size:10px;line-height:1.3;letter-spacing:2px;text-transform:uppercase;color:#F5D98D;font-weight:bold;">OFFICIAL EVENT ITINERARY</div>' +
    '<h1 style="margin:5px 0 3px;font-size:23px;line-height:1.2;color:#ffffff;letter-spacing:0.5px;font-weight:bold;">GROWTH GRID <span style="color:#F5D98D;">2027</span></h1>' +
    '<div style="margin:0;font-size:11px;line-height:1.3;letter-spacing:2px;color:#35A9F5;font-weight:bold;">BUILD &bull; GROW &bull; SCALE</div>' +
    '</td>' +
    '</tr>' +
    '<tr>' +
    '<td class="card-body" style="width:100%;box-sizing:border-box;padding:20px 22px;background-color:#ffffff;color:#061B42;">' +
    '<p class="lead-greeting" style="margin:0 0 10px;font-size:17px;line-height:1.35;font-weight:bold;color:#061B42;">Dear ' +
    fullName +
    ',</p>' +
    '<p style="margin:0 0 10px;font-size:13.5px;line-height:1.55;color:#1e293b;">' +
    'Thank you for registering for <strong>NEXARA NETWORK &ndash; GROWTH GRID 2027</strong>. Your seat is confirmed, and we look forward to welcoming you as we unveil <strong>Nexara 360</strong> together.' +
    '</p>' +
    '<p style="margin:0 0 14px;font-size:13.5px;line-height:1.55;color:#1e293b;">' +
    'Please find the official event itinerary attached to this email so you can plan your day smoothly. We kindly request you to arrive by <strong>9:30 AM</strong> for registration and keep your <strong>Unique QR Code Received via mail or whatsapp</strong> handy at the venue.' +
    '</p>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-bottom:14px;box-sizing:border-box;">' +
    '<tr>' +
    '<td class="details-box" style="width:100%;box-sizing:border-box;background-color:#F5F9FF;border-radius:10px;padding:12px 15px;border:1px solid #dbeafe;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;box-sizing:border-box;">' +
    '<tr><td style="padding:0 0 6px;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;font-weight:bold;color:#0755B8;">Event &amp; Seat Details</td></tr>' +
    '<tr><td style="padding:0 0 5px;font-size:13px;line-height:1.45;color:#334155;"><strong>Delegate:</strong> ' +
    fullName +
    company +
    '</td></tr>' +
    '<tr><td style="padding:0 0 5px;font-size:13px;line-height:1.45;color:#334155;"><strong>Seats Reserved:</strong> ' +
    attendeesCount +
    '</td></tr>' +
    seatNamesRow +
    regIdRow +
    '<tr><td style="padding:4px 0 8px;"><div style="height:1px;line-height:1px;background-color:#cbd5e1;">&nbsp;</div></td></tr>' +
    '<tr><td style="padding:0 0 5px;font-size:13px;line-height:1.45;color:#061B42;"><strong>Date:</strong> 23 December 2026</td></tr>' +
    '<tr><td style="padding:0;font-size:13px;line-height:1.45;color:#061B42;"><strong>Venue:</strong> THE GAURS SAROVAR PREMIERE, Gaur City Club, GH-01, Sector 04, Greater Noida West, India, 201309</td></tr>' +
    '</table>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-bottom:14px;box-sizing:border-box;">' +
    '<tr>' +
    '<td align="center" style="padding:0;">' +
    '<img class="fluid-img" src="' +
    ITINERARY_IMAGE_URL +
    '" alt="NEXARA NETWORK – GROWTH GRID 2027 Event Itinerary" width="420" style="display:block;margin:0 auto;width:100%;max-width:420px !important;height:auto !important;border-radius:10px;border:1px solid #D9AA43;" />' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '<p style="margin:0 0 10px;font-size:13px;line-height:1.5;color:#334155;">' +
    'For any assistance, feel free to reach us at <strong>+91 991150 6677</strong> or <a href="mailto:info@nexaranetwork.in" style="color:#0755B8;text-decoration:underline;">info@nexaranetwork.in</a>.' +
    '</p>' +
    '<p style="margin:0 0 12px;font-size:13.5px;line-height:1.5;font-weight:bold;color:#0755B8;">' +
    'We look forward to hosting you!' +
    '</p>' +
    '<p style="margin:0;font-size:13px;line-height:1.5;color:#061B42;">' +
    'Warm regards,<br />' +
    '<strong>Team Nexara Network</strong><br />' +
    'Email: <a href="mailto:info@nexaranetwork.in" style="color:#0755B8;text-decoration:none;">info@nexaranetwork.in</a><br />' +
    'Contact: +91 9911506677' +
    '</p>' +
    '</td>' +
    '</tr>' +
    '<tr>' +
    '<td align="center" class="footer-cell" style="width:100%;box-sizing:border-box;background-color:#061B42;padding:12px 18px;text-align:center;color:#F5D98D;font-size:12px;line-height:1.4;">' +
    '<em>Connecting Networks. Empowering Futures.</em>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '</body>' +
    '</html>';

  const mailOpts = {
    to: recipient,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: 'NEXARA NETWORK – Growth Grid 2027',
  };
  if (itineraryBlob) {
    mailOpts.attachments = [itineraryBlob];
  }

  MailApp.sendEmail(mailOpts);
  return true;
}

function testItineraryEmail() {
  const testEmail = 'nishi@nexaranetwork.in';
  let fullName = 'Nishi';
  let registrationId = 'NXG27-TEST02';
  let companyName = 'Nexara Network';
  let attendeesCount = '2';
  let additionalAttendees = 'Test Attendee 2';

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss ? ss.getSheetByName(SHEET_NAME) : null;
  if (sheet && sheet.getLastRow() >= 2) {
    const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 15).getValues();
    // Search from newest row upward so the latest 2-attendee test row is used
    for (let i = rows.length - 1; i >= 0; i -= 1) {
      if (String(rows[i][5] || '').trim().toLowerCase() === testEmail) {
        fullName = String(rows[i][3] || '').trim() || fullName;
        registrationId = String(rows[i][1] || '').trim() || registrationId;
        companyName = String(rows[i][7] || '').trim();
        attendeesCount = String(rows[i][13] || '').trim() || '1';
        additionalAttendees = String(rows[i][14] || '').trim();
        break;
      }
    }
  }

  const blob = getItineraryBlob_();
  sendItineraryEmailToDelegate_(
    {
      fullName: fullName,
      emailAddress: testEmail,
      registrationId: registrationId,
      companyName: companyName,
      attendeesCount: attendeesCount,
      additionalAttendees: additionalAttendees,
    },
    blob
  );
  Logger.log(
    'Test itinerary email sent to ' +
      testEmail +
      ' (' +
      registrationId +
      ', seats: ' +
      attendeesCount +
      ')'
  );
}

function sendItineraryToAllRegistered() {
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    Logger.log('No registrations found.');
    return;
  }

  const itineraryCol = 19; // Column S
  const headerCell = sheet.getRange(1, itineraryCol);
  if (!String(headerCell.getValue() || '').trim()) {
    headerCell
      .setValue('Itinerary Sent')
      .setBackground('#061B42')
      .setFontColor('#F5D98D')
      .setFontWeight('bold');
  }

  const dataRange = sheet.getRange(2, 1, lastRow - 1, itineraryCol);
  const rows = dataRange.getValues();
  const itineraryBlob = getItineraryBlob_();
  const seenEmails = {};
  const timestamp =
    Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd/MM/yyyy HH:mm') + ' IST';

  let sentCount = 0;
  let skippedCount = 0;

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    const regId = String(row[1] || '').trim();
    const fullName = String(row[3] || '').trim() || 'Guest';
    const emailRaw = String(row[5] || '').trim();
    const companyName = String(row[7] || '').trim();
    const attendeesCount = String(row[13] || '').trim() || '1';
    const additionalAttendees = String(row[14] || '').trim();
    const emailKey = emailRaw.toLowerCase();
    const alreadySent = String(row[itineraryCol - 1] || '').trim();

    if (!emailKey || emailKey.indexOf('@') === -1) {
      skippedCount += 1;
      continue;
    }

    if (alreadySent || seenEmails[emailKey]) {
      if (seenEmails[emailKey] && !alreadySent) {
        sheet.getRange(i + 2, itineraryCol).setValue('Duplicate skipped (' + timestamp + ')');
      }
      skippedCount += 1;
      continue;
    }

    sendItineraryEmailToDelegate_(
      {
        fullName: fullName,
        emailAddress: emailRaw,
        registrationId: regId,
        companyName: companyName,
        attendeesCount: attendeesCount,
        additionalAttendees: additionalAttendees,
      },
      itineraryBlob
    );

    seenEmails[emailKey] = true;
    sheet.getRange(i + 2, itineraryCol).setValue('Sent (' + timestamp + ')');
    sentCount += 1;
    Utilities.sleep(250);
  }

  Logger.log(
    'Itinerary blast complete. Sent: ' +
      sentCount +
      ', Skipped: ' +
      skippedCount +
      ', Remaining quota: ' +
      MailApp.getRemainingDailyQuota()
  );
}

function checkEmailQuota() {
  Logger.log('Remaining daily email quota: ' + MailApp.getRemainingDailyQuota());
}

function sendThankYouEmailToDelegate_(details) {
  const recipient = String(details.emailAddress || '').trim();
  if (!recipient) return false;

  const rawName = String(details.fullName || 'Guest').trim() || 'Guest';
  const fullName = escapeHtml_(rawName);

  const subject = 'A Heartfelt Thank You from Team NEXARA! | GROWTH GRID 2027';

  const plainBody =
    'Dear ' +
    rawName +
    ',\n\n' +
    'A Heartfelt Thank You from Team NEXARA!\n\n' +
    'We extend our sincere gratitude to all our esteemed guests for taking time out of their busy schedules and gracing NEXARA – Growth Grid 2027 with their valuable presence.\n\n' +
    'Your encouragement, participation and support made the event truly memorable and meaningful for us.\n\n' +
    'As we embark on this exciting journey, we look forward to your valuable suggestions, guidance and continued support in turning our vision into reality — connecting millions of users through an integrated VAS platform, creating new opportunities and ensuring mutual growth and a true win-win for every stakeholder.\n\n' +
    "Together, let's build a stronger, more connected and digitally empowered ecosystem.\n\n" +
    'With sincere thanks and warm regards,\n' +
    'Team NEXARA\n\n' +
    'Email: info@nexaranetwork.in\n' +
    'Contact: +91 991150 6677\n' +
    'Connecting Networks. Empowering Futures.';

  const htmlBody =
    '<!DOCTYPE html>' +
    '<html lang="en">' +
    '<head>' +
    '<meta charset="UTF-8" />' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
    '<meta http-equiv="X-UA-Compatible" content="IE=edge" />' +
    '<title>' + subject + '</title>' +
    '<style type="text/css">' +
    'body, table, td, p, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }' +
    'table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; }' +
    'img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; max-width: 100% !important; }' +
    '@media only screen and (max-width: 600px) {' +
    '  .outer-wrap { padding: 14px 10px !important; }' +
    '  .container { width: 100% !important; max-width: 100% !important; }' +
    '  .card { width: 100% !important; border-radius: 14px !important; }' +
    '  .card-header { width: 100% !important; padding: 16px 14px !important; box-sizing: border-box !important; }' +
    '  .card-body { width: 100% !important; padding: 18px 16px !important; box-sizing: border-box !important; }' +
    '  .highlight-box { width: 100% !important; padding: 14px 14px !important; box-sizing: border-box !important; }' +
    '  h1, h2 { font-size: 20px !important; line-height: 1.3 !important; }' +
    '  p { font-size: 14.5px !important; line-height: 1.6 !important; }' +
    '  .lead-greeting { font-size: 17px !important; line-height: 1.35 !important; }' +
    '  .footer-cell { padding: 12px 16px !important; }' +
    '}' +
    '</style>' +
    '</head>' +
    '<body style="margin:0;padding:0;background-color:#F5F9FF;font-family:Arial,Helvetica,sans-serif;color:#061B42;width:100% !important;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#F5F9FF;margin:0;padding:0;">' +
    '<tr>' +
    '<td align="center" class="outer-wrap" style="padding:14px 12px;">' +
    '<table role="presentation" class="container" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:560px;margin:0 auto;box-sizing:border-box;">' +
    '<tr>' +
    '<td style="padding:0;">' +
    '<table role="presentation" class="card" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#ffffff;border:1px solid #D9AA43;border-radius:16px;overflow:hidden;box-sizing:border-box;">' +
    '<tr>' +
    '<td align="center" class="card-header" style="width:100%;box-sizing:border-box;background-color:#061B42;background-image:linear-gradient(135deg,#04122D,#061B42,#0755B8);padding:18px 20px 15px;text-align:center;border-bottom:3px solid #D9AA43;">' +
    '<img src="https://nexara-growth-grid-2027.info-nexaranetwork.workers.dev/nexara-logo.png" alt="NEXARA NETWORK" width="118" height="42" style="display:block;margin:0 auto 8px;width:118px !important;max-width:118px !important;height:42px !important;border:0;" />' +
    '<div style="margin:0;font-size:10px;line-height:1.3;letter-spacing:2px;text-transform:uppercase;color:#F5D98D;font-weight:bold;">A HEARTFELT THANK YOU</div>' +
    '<h1 style="margin:5px 0 3px;font-size:22px;line-height:1.25;color:#ffffff;letter-spacing:0.5px;font-weight:bold;">GROWTH GRID <span style="color:#F5D98D;">2027</span></h1>' +
    '<div style="margin:0;font-size:11px;line-height:1.3;letter-spacing:2px;color:#35A9F5;font-weight:bold;">BUILD &bull; GROW &bull; SCALE</div>' +
    '</td>' +
    '</tr>' +
    '<tr>' +
    '<td class="card-body" style="width:100%;box-sizing:border-box;padding:22px 24px;background-color:#ffffff;color:#061B42;">' +
    '<p class="lead-greeting" style="margin:0 0 12px;font-size:17px;line-height:1.35;font-weight:bold;color:#061B42;">Dear ' +
    fullName +
    ',</p>' +
    '<p style="margin:0 0 12px;font-size:15px;line-height:1.45;font-weight:bold;color:#0755B8;">' +
    'A Heartfelt Thank You from Team NEXARA!' +
    '</p>' +
    '<p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#1e293b;">' +
    'We extend our sincere gratitude to all our esteemed guests for taking time out of their busy schedules and gracing <strong>NEXARA &ndash; Growth Grid 2027</strong> with their valuable presence.' +
    '</p>' +
    '<p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#1e293b;">' +
    'Your encouragement, participation and support made the event truly memorable and meaningful for us.' +
    '</p>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;margin-bottom:14px;box-sizing:border-box;">' +
    '<tr>' +
    '<td class="highlight-box" style="width:100%;box-sizing:border-box;background-color:#F5F9FF;border-left:4px solid #D9AA43;border-radius:10px;padding:14px 16px;border-top:1px solid #dbeafe;border-right:1px solid #dbeafe;border-bottom:1px solid #dbeafe;">' +
    '<p style="margin:0;font-size:13.5px;line-height:1.6;color:#061B42;">' +
    'As we embark on this exciting journey, we look forward to your valuable suggestions, guidance and continued support in turning our vision into reality &mdash; connecting millions of users through an integrated VAS platform, creating new opportunities and ensuring mutual growth and a true win-win for every stakeholder.' +
    '</p>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '<p style="margin:0 0 14px;font-size:14px;line-height:1.6;font-weight:bold;color:#0755B8;">' +
    'Together, let&rsquo;s build a stronger, more connected and digitally empowered ecosystem.' +
    '</p>' +
    '<p style="margin:0 0 14px;font-size:13.5px;line-height:1.55;color:#061B42;">' +
    'With sincere thanks and warm regards,<br />' +
    '<strong>Team NEXARA</strong>' +
    '</p>' +
    '<div style="height:1px;line-height:1px;background-color:#e2e8f0;margin:0 0 12px;">&nbsp;</div>' +
    '<p style="margin:0;font-size:12.5px;line-height:1.5;color:#475569;">' +
    'Reach us at <strong>+91 991150 6677</strong> or <a href="mailto:info@nexaranetwork.in" style="color:#0755B8;text-decoration:underline;">info@nexaranetwork.in</a>.' +
    '</p>' +
    '</td>' +
    '</tr>' +
    '<tr>' +
    '<td align="center" class="footer-cell" style="width:100%;box-sizing:border-box;background-color:#061B42;padding:12px 18px;text-align:center;color:#F5D98D;font-size:12px;line-height:1.4;">' +
    '<em>Connecting Networks. Empowering Futures.</em>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '</td>' +
    '</tr>' +
    '</table>' +
    '</body>' +
    '</html>';

  MailApp.sendEmail({
    to: recipient,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: 'Team NEXARA – Growth Grid 2027',
  });
  return true;
}

function testThankYouEmail() {
  const testEmail = 'nishiwork1234@gmail.com';
  let fullName = 'Nishi';

  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    const rows = sheet.getRange(2, 1, lastRow - 1, 6).getValues();
    for (let i = rows.length - 1; i >= 0; i -= 1) {
      if (String(rows[i][5] || '').trim().toLowerCase() === testEmail.toLowerCase()) {
        fullName = String(rows[i][3] || '').trim() || fullName;
        break;
      }
    }
  }

  sendThankYouEmailToDelegate_({
    fullName: fullName,
    emailAddress: testEmail,
  });
  Logger.log('Test thank-you email sent to ' + testEmail + ' (' + fullName + ')');
}

function sendThankYouToAllRegistered() {
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    Logger.log('No registrations found.');
    return;
  }

  const thankYouCol = 20; // Column T
  const headerCell = sheet.getRange(1, thankYouCol);
  if (!String(headerCell.getValue() || '').trim()) {
    headerCell
      .setValue('Thank You Sent')
      .setBackground('#061B42')
      .setFontColor('#F5D98D')
      .setFontWeight('bold');
  }

  const dataRange = sheet.getRange(2, 1, lastRow - 1, thankYouCol);
  const rows = dataRange.getValues();
  const seenEmails = {};
  const timestamp =
    Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd/MM/yyyy HH:mm') + ' IST';

  let sentCount = 0;
  let skippedCount = 0;

  // Record any emails that were already sent in previous runs so duplicate rows stay skipped
  for (let i = 0; i < rows.length; i += 1) {
    const existingEmail = String(rows[i][5] || '').trim().toLowerCase();
    const existingStatus = String(rows[i][thankYouCol - 1] || '').trim();
    if (existingEmail && existingStatus && existingStatus.indexOf('Sent') === 0) {
      seenEmails[existingEmail] = true;
    }
  }

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    const fullName = String(row[3] || '').trim() || 'Guest';
    const emailRaw = String(row[5] || '').trim();
    const emailKey = emailRaw.toLowerCase();
    const alreadySent = String(row[thankYouCol - 1] || '').trim();

    if (!emailKey || emailKey.indexOf('@') === -1) {
      skippedCount += 1;
      continue;
    }

    if (alreadySent || seenEmails[emailKey]) {
      if (seenEmails[emailKey] && !alreadySent) {
        sheet.getRange(i + 2, thankYouCol).setValue('Duplicate skipped (' + timestamp + ')');
      }
      skippedCount += 1;
      continue;
    }

    sendThankYouEmailToDelegate_({
      fullName: fullName,
      emailAddress: emailRaw,
    });

    seenEmails[emailKey] = true;
    sheet.getRange(i + 2, thankYouCol).setValue('Sent (' + timestamp + ')');
    sentCount += 1;
    Utilities.sleep(250);
  }

  Logger.log(
    'Thank You blast complete. Sent: ' +
      sentCount +
      ', Skipped: ' +
      skippedCount +
      ', Remaining quota: ' +
      MailApp.getRemainingDailyQuota()
  );
}

function doGet() {
  return jsonOutput_({
    success: true,
    service: 'Nexara Growth Grid 2027 Registration Webhook',
    status: 'ready',
    emailCapable: true,
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (err) {
    return jsonOutput_({
      success: false,
      error: 'Server busy. Please retry your registration.',
    });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonOutput_({
        success: false,
        error: 'Empty request payload.',
      });
    }

    const data = JSON.parse(e.postData.contents);

    if (REGISTRATION_CLOSED) {
      return jsonOutput_({
        success: false,
        registrationClosed: true,
        error:
          'Thank you for your interest in NEXARA NETWORK – GROWTH GRID 2027. Our event held on 23 December 2026 has now concluded, and registrations are officially closed.',
      });
    }

    // Optional shared secret validation
    const expectedSecret =
      PropertiesService.getScriptProperties().getProperty('REGISTRATION_SECRET');
    if (expectedSecret && data.secret !== expectedSecret) {
      return jsonOutput_({
        success: false,
        error: 'Unauthorized request.',
      });
    }

    if (!data.fullName || !data.mobileNumber || !data.emailAddress || !data.consent) {
      return jsonOutput_({
        success: false,
        error: 'Missing required registration fields.',
      });
    }

    const sheet = getOrCreateSheet_();
    const submissionId = String(data.submissionId || '').trim();

    // Deduplicate repeated submissions for the same submissionId
    const existing = findExistingBySubmissionId_(sheet, submissionId);
    if (existing) {
      return jsonOutput_({
        success: true,
        duplicate: true,
        registrationId: existing.registrationId,
        submittedAt: data.submittedAtIst || '',
        emailSent: false,
      });
    }

    const registrationId =
      String(data.registrationId || '').trim() ||
      'NXG27-' + Utilities.getUuid().slice(0, 6).toUpperCase();
    const submittedAt =
      String(data.submittedAtIst || '').trim() ||
      Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd/MM/yyyy HH:mm:ss') + ' IST';

    const additionalNames = Array.isArray(data.additionalAttendees)
      ? data.additionalAttendees.join(', ')
      : String(data.additionalAttendees || '');

    sheet.appendRow([
      submittedAt,
      registrationId,
      submissionId,
      String(data.fullName).trim(),
      String(data.mobileNumber).trim(),
      String(data.emailAddress).trim(),
      String(data.whatsappNumber || '').trim(),
      String(data.companyName || '').trim(),
      String(data.designation || '').trim(),
      String(data.city || '').trim(),
      String(data.state || '').trim(),
      String(data.businessCategory || '').trim(),
      String(data.nexara360Interest || '').trim(),
      String(data.attendeesCount || '').trim(),
      additionalNames,
      String(data.referralSource || '').trim(),
      String(data.businessRequirements || '').trim(),
      data.consent === true ? 'Yes' : 'No',
    ]);

    let emailSent = false;
    let emailError = '';
    try {
      emailSent = sendConfirmationEmail_({
        fullName: String(data.fullName).trim(),
        emailAddress: String(data.emailAddress).trim(),
        companyName: String(data.companyName || '').trim(),
        attendeesCount: String(data.attendeesCount || '1').trim(),
        additionalAttendees: additionalNames,
        registrationId: registrationId,
      });
    } catch (mailErr) {
      emailSent = false;
      emailError = mailErr && mailErr.message ? mailErr.message : 'MailApp error';
    }

    var result = {
      success: true,
      registrationId: registrationId,
      submittedAt: submittedAt,
      emailSent: emailSent,
    };
    if (emailError) {
      result.emailError = emailError;
    }

    return jsonOutput_(result);
  } catch (error) {
    return jsonOutput_({
      success: false,
      error: error && error.message ? error.message : 'Unable to save row.',
    });
  } finally {
    lock.releaseLock();
  }
}
