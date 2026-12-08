// Google Apps Script backend for the invitation.
//  - RSVP replies  -> rows in the "RSVP" tab of this Google Sheet (+ a "Summary" tab with totals)
//  - Guest photos  -> files in a Drive folder called "Wedding Guest Photos"
//
// SETUP
// 1. Create a Google Sheet. Open Extensions > Apps Script, paste this file, save.
// 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
//    The first deployment asks you to allow Sheets and Drive access.
// 3. Copy the web-app URL into appsScriptUrl in src/config.js.
// After editing this file later: Deploy > Manage deployments > Edit > New version.
//
// EXCEL: in the Sheet use File > Download > Microsoft Excel (.xlsx) at any time.

var FOLDER_NAME = 'Wedding Guest Photos';
var HEADERS = ['Time', 'Name', 'Phone / WhatsApp', 'Email', 'Attending', 'Adults', 'Children', 'Total guests', 'Message', 'Language'];

function rsvpSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('RSVP');
  if (!sh) {
    sh = ss.getSheets()[0];
    sh.setName('RSVP');
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#e6dcfa');
    sh.setFrozenRows(1);
    sh.setColumnWidth(1, 150); sh.setColumnWidth(2, 180); sh.setColumnWidth(3, 150); sh.setColumnWidth(4, 200); sh.setColumnWidth(9, 280);
  }
  var sum = ss.getSheetByName('Summary');
  if (!sum) {
    sum = ss.insertSheet('Summary');
    sum.getRange('A1:B6').setValues([
      ['Replies received', '=COUNTA(RSVP!B2:B)'],
      ['Replies: attending', '=COUNTIF(RSVP!E2:E,"Yes")'],
      ['Replies: not attending', '=COUNTIF(RSVP!E2:E,"No")'],
      ['Adults attending', '=SUM(RSVP!F2:F)'],
      ['Children attending', '=SUM(RSVP!G2:G)'],
      ['Total guests attending', '=SUM(RSVP!H2:H)']
    ]);
    sum.getRange('A1:A6').setFontWeight('bold');
    sum.setColumnWidth(1, 220);
  }
  return sh;
}

function folder_() {
  var it = DriveApp.getFoldersByName(FOLDER_NAME);
  if (it.hasNext()) return it.next();
  var f = DriveApp.createFolder(FOLDER_NAME);
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); // lets the page show thumbnails
  return f;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.type === 'photo') {
      var name = (d.guest ? d.guest + ' - ' : '') + (d.name || 'photo.jpg');
      folder_().createFile(Utilities.newBlob(Utilities.base64Decode(d.data), d.mime || 'image/jpeg', name));
      return ContentService.createTextOutput('ok');
    }
    var sh = rsvpSheet_();
    var adults = Number(d.adults) || 0, kids = Number(d.children) || 0;
    // Phone is stored as text so a leading 0 or + is kept.
    sh.appendRow([new Date(d.time || Date.now()), d.name, "'" + d.phone, d.email || '', d.attending, adults, kids, adults + kids, d.message || '', d.lang || '']);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

// Returns the newest 200 guest photos as [{id, name}] for the gallery.
function doGet(e) {
  var out = [];
  var files = folder_().getFiles();
  while (files.hasNext() && out.length < 400) {
    var f = files.next();
    out.push({ id: f.getId(), name: f.getName(), t: f.getDateCreated().getTime() });
  }
  out.sort(function (a, b) { return b.t - a.t; });
  return ContentService.createTextOutput(JSON.stringify(out.slice(0, 200))).setMimeType(ContentService.MimeType.JSON);
}
