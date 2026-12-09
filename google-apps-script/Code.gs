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
  const additional = details.additionalAttendees
    ? '<p style="margin:6px 0 0;font-size:13px;color:#334155;"><strong>Accompanying Delegates:</strong> ' +
      escapeHtml_(details.additionalAttendees) +
      '</p>'
    : '';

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
    '<div style="margin:0;padding:24px;background-color:#F5F9FF;font-family:Arial,Helvetica,sans-serif;color:#061B42;">' +
    '<div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #D9AA43;">' +
    '<div style="background-color:#061B42;background:linear-gradient(135deg,#04122D,#061B42,#0755B8);padding:26px 28px 22px;text-align:center;border-bottom:3px solid #D9AA43;">' +
    '<img src="https://nexara-growth-grid-2027.info-nexaranetwork.workers.dev/nexara-logo.png" alt="NEXARA NETWORK" height="54" style="display:block;margin:0 auto 12px;height:54px;width:auto;border:0;" />' +
    '<p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#F5D98D;font-weight:bold;">PRESENTS</p>' +
    '<h1 style="margin:8px 0 6px;font-size:28px;color:#ffffff;letter-spacing:0.5px;">GROWTH GRID <span style="color:#F5D98D;">2027</span></h1>' +
    '<p style="margin:0;font-size:12px;letter-spacing:2.5px;color:#35A9F5;font-weight:bold;">BUILD &bull; GROW &bull; SCALE</p>' +
    '</div>' +
    '<div style="padding:28px;">' +
    '<p style="margin:0 0 12px;font-size:18px;font-weight:bold;color:#061B42;">Dear ' +
    fullName +
    ',</p>' +
    '<p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:#1e293b;">' +
    'Thank you for registering for <strong>NEXARA NETWORK – GROWTH GRID 2027</strong>. Your seat is officially confirmed, and we look forward to welcoming you as we unveil <strong>Nexara 360</strong> and shape tomorrow&rsquo;s digital ecosystem together.' +
    '</p>' +
    '<p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#0755B8;font-weight:bold;">' +
    'We will be eagerly waiting to host you at the event!' +
    '</p>' +
    '<div style="background:#061B42;border:1px solid #D9AA43;border-radius:12px;padding:16px 20px;text-align:center;margin-bottom:20px;">' +
    '<p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#F5D98D;">Unique Registration ID</p>' +
    '<p style="margin:6px 0 0;font-size:22px;font-weight:bold;letter-spacing:2px;color:#ffffff;font-family:monospace;">' +
    regId +
    '</p>' +
    '</div>' +
    '<div style="background:#F5F9FF;border-radius:12px;padding:16px 18px;border:1px solid #dbeafe;margin-bottom:18px;">' +
    '<p style="margin:0 0 6px;font-size:13px;color:#334155;"><strong>Delegate:</strong> ' +
    fullName +
    ' (' +
    company +
    ')</p>' +
    '<p style="margin:0 0 6px;font-size:13px;color:#334155;"><strong>Seats Reserved:</strong> ' +
    attendeesCount +
    '</p>' +
    additional +
    '<hr style="border:none;border-top:1px solid #cbd5e1;margin:12px 0;" />' +
    '<p style="margin:0 0 6px;font-size:13px;color:#061B42;"><strong>Date:</strong> 23 December 2026</p>' +
    '<p style="margin:0 0 6px;font-size:13px;color:#061B42;"><strong>Time:</strong> 10:00 AM &ndash; 5:00 PM</p>' +
    '<p style="margin:0;font-size:13px;color:#061B42;"><strong>Venue:</strong> THE GAURS SAROVAR PREMIERE, Gaur City Club, GH-01, Sector 04, Greater Noida West, India, 201309</p>' +
    '</div>' +
    '<p style="margin:0;font-size:12px;line-height:1.5;color:#475569;">' +
    'Need assistance? Reach us at <strong>+91 991150 6677</strong> or <a href="mailto:info@nexaranetwork.in" style="color:#0755B8;">info@nexaranetwork.in</a>.' +
    '</p>' +
    '</div>' +
    '<div style="background:#061B42;padding:14px 20px;text-align:center;color:#F5D98D;font-size:12px;">' +
    '<em>Together for a Stronger, Smarter Tomorrow.</em>' +
    '</div>' +
    '</div>' +
    '</div>';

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
