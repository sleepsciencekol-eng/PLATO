/**
 * PLATO-11 — Google Apps Script backend
 *
 * SETUP:
 * 1. Open (or create) the Google Sheet you want responses saved to.
 * 2. Extensions -> Apps Script.
 * 3. Delete any placeholder code and paste this file's contents in.
 * 4. In the Sheet itself, add a header row (row 1) with EXACTLY these
 *    column names, in any order you like:
 *
 *    Timestamp | Patient Name | Date of Assessment | C1 Sleep quality (0-10)
 *    A1 Felt tired | A2 Felt sleepy | A3 Felt exhausted | A4 Felt irritable
 *    A5 Morning headaches | A6 Nodded off during activity
 *    A7 Nodded off sitting quietly | A8 Difficult to concentrate
 *    B1 Told that I snored | B2 Difficulty staying asleep
 *
 * 5. Deploy -> New deployment -> type "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 * 6. Copy the resulting /exec URL into config.js as SCRIPT_URL.
 * 7. Whenever you edit this script, redeploy (Manage deployments -> Edit -> New version)
 *    for the changes to take effect on the live URL.
 */

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    const lastCol = sheet.getLastColumn();
    const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];

    const row = headers.map(function (h) {
      return Object.prototype.hasOwnProperty.call(data, h) ? data[h] : "";
    });

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Optional: lets you sanity-check the deployment by visiting the /exec URL
 * directly in a browser (a GET request instead of the form's POST).
 */
function doGet(e) {
  return ContentService
    .createTextOutput("PLATO-11 endpoint is live. Submit via POST.")
    .setMimeType(ContentService.MimeType.TEXT);
}
