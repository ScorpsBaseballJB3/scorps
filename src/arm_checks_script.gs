// Scorps sheet: arm checks + Showdown results + Top Dog points.
// Paste into Extensions > Apps Script of the "Scorps Arm Checks" sheet.
// 1) Run setup once.  2) Deploy > New deployment > Web app,
//    Execute as: Me, Who has access: Anyone. Send the /exec URL to Claude.

const ARM = "Arm checks", SD = "Showdown", PTS = "Points", DOCS = "Coach data", SET = "Settings";

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const mk = (name, head) => {
    const sh = ss.getSheetByName(name) || ss.insertSheet(name);
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold").setBackground("#3a2363").setFontColor("#ffffff");
    sh.setFrozenRows(1);
    return sh;
  };
  const a = mk(ARM, ["Logged", "Date", "Player", "When", "Arm (1-5)"]);
  mk(SD, ["Logged", "Date", "Player", "Showdown", "Catcher", "Score", "Hits", "Throws", "Catcher hit value"]);
  mk(PTS, ["Logged", "Date", "Player", "Category", "Points", "Note"]);
  mk(DOCS, ["Path", "JSON", "Updated"]);
  const st = mk(SET, ["Coach key (type this into your coach page once)", ""]);
  if (!st.getRange("A2").getValue()) st.getRange("A2").setValue(Math.random().toString(36).slice(2, 8).toUpperCase());
  const r = a.getRange("A2:E1000");
  a.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied("=AND($E2<>\"\",$E2<=2)")
      .setBackground("#f8c9d6").setFontColor("#7a0f2e").setBold(true).setRanges([r]).build(),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied("=$E2>=4").setBackground("#d4f2e8").setRanges([r]).build()
  ]);
}

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const player = String(b.player || "").slice(0, 60), date = String(b.date || "").slice(0, 10);
    if (!player) return out("bad");
    if (b.type === "showdown") {
      const sh = ss.getSheetByName(SD);
      replaceRow(sh, date, player, null);
      sh.insertRowAfter(1);
      sh.getRange(2, 1, 1, 9).setValues([[new Date(), date, player, String(b.game || ""), b.catcher ? "Yes" : "", Number(b.score) || 0, Number(b.hits) || 0, Number(b.throws) || 0, Number(b.cv) || ""]]);
      sh.getRange(2, 2).setNumberFormat("@");
      return out("ok");
    }
    if (b.type === "doc") {
      if (String(b.key || "") !== coachKey()) return out("denied");
      const sh = ss.getSheetByName(DOCS), path = String(b.path || "").slice(0, 120);
      if (!path) return out("bad");
      const n = sh.getLastRow() - 1, v = n > 0 ? sh.getRange(2, 1, n, 1).getValues() : [];
      const json = JSON.stringify(b.data || {});
      for (let i = 0; i < v.length; i++) if (v[i][0] === path) { sh.getRange(i + 2, 2, 1, 2).setValues([[json, new Date()]]); return out("ok"); }
      sh.appendRow([path, json, new Date()]);
      return out("ok");
    }
    if (b.type === "points") {
      const sh = ss.getSheetByName(PTS);
      sh.insertRowAfter(1);
      sh.getRange(2, 1, 1, 6).setValues([[new Date(), date, player, String(b.cat || ""), Number(b.pts) || 0, String(b.note || "").slice(0, 80)]]);
      sh.getRange(2, 2).setNumberFormat("@");
      return out("ok");
    }
    // default: arm gauge
    const n = Number(b.n), when = b.when === "after" ? "After" : "Before";
    if (!(n >= 1 && n <= 5)) return out("bad");
    const sh = ss.getSheetByName(ARM);
    replaceRow(sh, date, player, when);
    sh.insertRowAfter(1);
    sh.getRange(2, 1, 1, 5).setValues([[new Date(), date, player, when, n]]);
    sh.getRange(2, 2).setNumberFormat("@");
    return out("ok");
  } catch (err) { return out("error"); }
  finally { lock.releaseLock(); }
}

// Same player + date (+ when) replaces the old row, so re-taps don't double count.
function replaceRow(sh, date, player, when) {
  const rows = Math.max(0, Math.min(sh.getLastRow() - 1, 400));
  if (!rows) return;
  const v = sh.getRange(2, 2, rows, 3).getDisplayValues();
  for (let i = 0; i < v.length; i++) {
    if (v[i][0] === date && v[i][1] === player && (when === null || v[i][2] === when)) { sh.deleteRow(i + 2); return; }
  }
}

// GET ?board=1 -> Top Dog standings, best Showdown scores, catcher hit value
function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const q = (e && e.parameter) || {};
  if (q.docs || q.doc || q.arm) {
    if (String(q.key || "") !== coachKey()) return json({ denied: true });
    if (q.arm) {
      const rows = rowsOf(ss.getSheetByName(ARM), 5).slice(0, 400);
      return json({ arm: rows.map(r => ({ date: r[1], player: r[2], when: r[3], n: Number(r[4]) })) });
    }
    const all = rowsOf(ss.getSheetByName(DOCS), 2).map(r => ({ path: r[0], data: safe(r[1]) }));
    if (q.doc) { const d = all.find(x => x.path === q.doc); return json(d ? { exists: true, data: d.data } : { exists: false }); }
    const pre = q.docs + "/";
    return json({ docs: all.filter(x => x.path.indexOf(pre) === 0).map(x => ({ id: x.path.slice(pre.length), data: x.data })) });
  }
  const sd = rowsOf(ss.getSheetByName(SD), 9), pts = rowsOf(ss.getSheetByName(PTS), 6);
  const total = {}, best = {}, add = (p, n) => total[p] = (total[p] || 0) + n;
  // Showdown: top 5 each session (5,4,3,2,1) + beat-your-best (+2)
  const byDate = {};
  sd.forEach(r => { const d = String(r[1]); (byDate[d] = byDate[d] || []).push({ p: r[2], s: Number(r[5]) || 0, c: r[4] === "Yes", h: Number(r[6]) || 0 }); });
  Object.keys(byDate).sort().forEach(d => {
    const L = byDate[d].sort((a, b) => b.s - a.s);
    L.forEach((x, i) => { if (i < 5) add(x.p, 5 - i); });
    L.forEach(x => { if (best[x.p] !== undefined && x.s > best[x.p]) add(x.p, 2); best[x.p] = Math.max(best[x.p] || 0, x.s); });
  });
  pts.forEach(r => add(r[2], Number(r[4]) || 0));
  // catcher hit value: balance last 3 sessions' average pitcher score vs average catcher hits
  let cv = 6;
  const last = Object.keys(byDate).sort().slice(-3);
  if (last.length >= 3) {
    let ps = 0, pn = 0, ch = 0, cn = 0;
    last.forEach(d => byDate[d].forEach(x => { if (x.c) { ch += x.h; cn++; } else { ps += x.s; pn++; } }));
    if (pn && cn && ch) cv = Math.max(3, Math.min(10, Math.round((ps / pn) / (ch / cn))));
  }
  const board = Object.keys(total).map(p => ({ player: p, pts: total[p] })).sort((a, b) => b.pts - a.pts);
  return ContentService.createTextOutput(JSON.stringify({ board, best, catcherValue: cv })).setMimeType(ContentService.MimeType.JSON);
}

function rowsOf(sh, w) { if (!sh) return []; const n = sh.getLastRow() - 1; return n > 0 ? sh.getRange(2, 1, n, w).getDisplayValues() : []; }
function out(s) { return ContentService.createTextOutput(s); }
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function safe(t) { try { return JSON.parse(t); } catch (e) { return {}; } }
function coachKey() { const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SET); return sh ? String(sh.getRange("A2").getValue()) : ""; }
