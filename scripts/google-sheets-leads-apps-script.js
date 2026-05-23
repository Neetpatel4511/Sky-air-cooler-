const SHEET_NAME = "Leads";
const COLUMNS = [
  "timestamp",
  "source",
  "name",
  "phone",
  "email",
  "product",
  "quantity",
  "industry",
  "area",
  "requirementType",
  "budget",
  "requirement",
  "details",
  "pageUrl",
  "whatsappMessage",
];

function doPost(event) {
  const sheet = getLeadSheet();
  const payload = JSON.parse(event.postData.contents || "{}");

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
  }

  sheet.appendRow(COLUMNS.map((column) => payload[column] || ""));

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getLeadSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  return spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
}
