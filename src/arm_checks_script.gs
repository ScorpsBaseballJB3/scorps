// Scorps arm checks -> Google Sheet
// Paste into Extensions > Apps Script of the "Scorps Arm Checks" sheet.
// 1) Run setup once.  2) Deploy > New deployment > Web app,
//    Execute as: Me, Who has access: Anyone. Copy the /exec URL to Claude.

const TAB = "Arm checks";

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
  sh.getRange(1, 1, 1, 5).setValues([["Logged", "Date", "Player", "When", "Arm (1-5)"]])
    .setFontWeight("bold").setBackground("#3a2363").setFontColor("#ffffff");
  sh.setFrozenRows(1);
  sh.setColumnWidths(1, 5, 120);
  sh.setColumnWidth(3, 150);
  const r = sh.getRange("A2:E1000");
  sh.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied("=AND($E2<>\"\",$E2<=2)")
      .setBackground("#f8c9d6").setFontColor("#7a0f2e").setBold(true).setRanges([r]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied("=$E2>=4")
      .setBackground("#d4f2e8").setRanges([r]).build()
  ]);
}

function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents);
    const n = Number(b.n);
    const player = String(b.player || "").slice(0, 60);
    const date = String(b.date || "").slice(0, 10);
    const when = b.when === "after" ? "After" : "Before";
    if (!player || !(n >= 1 && n <= 5)) return out("bad");
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    // Newest on top. A re-tap for the same player/date/when replaces the old row.
    const rows = Math.max(0, Math.min(sh.getLastRow() - 1, 200));
    if (rows) {
      const v = sh.getRange(2, 2, rows, 3).getDisplayValues();
      for (let i = 0; i < v.length; i++) {
        if (v[i][0] === date && v[i][1] === player && v[i][2] === when) { sh.deleteRow(i + 2); break; }
      }
    }
    sh.insertRowAfter(1);
    sh.getRange(2, 1, 1, 5).setValues([[new Date(), date, player, when, n]]);
    sh.getRange(2, 2).setNumberFormat("@");
    lock.releaseLock();
    return out("ok");
  } catch (err) { return out("error"); }
}

function out(s) { return ContentService.createTextOutput(s); }
