// Scorps sheet: arm checks + Showdown results + Top Dog points.
// Paste into Extensions > Apps Script of the "Scorps Arm Checks" sheet.
// 1) Run setup once.  2) Deploy > New deployment > Web app,
//    Execute as: Me, Who has access: Anyone. Send the /exec URL to Claude.

const ARM = "Arm checks", SD = "Showdown", PTS = "Points", DOCS = "Coach data", SET = "Settings", REF = "Reflections";

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const mk = (name, head) => {
    const sh = ss.getSheetByName(name) || ss.insertSheet(name);
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold").setBackground("#3a2363").setFontColor("#ffffff");
    sh.setFrozenRows(1);
    return sh;
  };
  const a = mk(ARM, ["Logged", "Date", "Player", "When", "Arm feel (1-10)", "Pain (1-5)", "Soreness (1-5)", "Where", "Talk to Coach"]);
  mk(SD, ["Logged", "Date", "Player", "Showdown", "Catcher", "Score", "Hits", "Throws", "Catcher hit value"]);
  mk(PTS, ["Logged", "Date", "Player", "Category", "Points", "Note"]);
  mk(DOCS, ["Path", "JSON", "Updated"]);
  const st = mk(SET, ["Coach key (type this into your coach page once)", ""]);
  if (!st.getRange("A2").getValue()) st.getRange("A2").setValue(Math.random().toString(36).slice(2, 8).toUpperCase());
  const r = a.getRange("A2:I1000");
  a.setConditionalFormatRules([
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied("=$I2=\"YES\"")
      .setBackground("#f8c9d6").setFontColor("#7a0f2e").setBold(true).setRanges([r]).build()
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
    if (b.type === "reflect") { // Dec 28: bullpen check-ins (pitchers per pen, catchers once a night)
      let sh = ss.getSheetByName(REF);
      if (!sh) { sh = ss.insertSheet(REF); sh.getRange(1, 1, 1, 11).setValues([["Logged", "Date", "Player", "Role", "Grade", "Why", "Answer 1", "Answer 2", "Answer 3", "Answer 4", "JSON"]]).setFontWeight("bold").setBackground("#3a2363").setFontColor("#ffffff"); sh.setFrozenRows(1); }
      const role = b.role === "Catcher" ? "Catcher" : "Pitcher", a = (b.a || []).map(x => String(x || "").slice(0, 200));
      replaceRow(sh, date, player, role);
      sh.insertRowAfter(1);
      sh.getRange(2, 1, 1, 11).setValues([[new Date(), date, player, role, Number(b.grade) || "", String(b.why || "").slice(0, 200), a[0] || "", a[1] || "", a[2] || "", a[3] || "", JSON.stringify({ g: Number(b.grade) || 0, w: String(b.why || "").slice(0, 200), a })]]);
      sh.getRange(2, 2).setNumberFormat("@");
      return out("ok");
    }
    if (b.type === "points") {
      const sh = ss.getSheetByName(PTS);
      sh.insertRowAfter(1);
      sh.getRange(2, 1, 1, 6).setValues([[new Date(), date, player, String(b.cat || ""), Number(b.pts) || 0, String(b.note || "").slice(0, 80)]]);
      sh.getRange(2, 2).setNumberFormat("@");
      return out("ok");
    }
    // default: arm check. New: arm feel 1-10, pain 1-5, soreness 1-5, where. Flag = pain 2+ or soreness 3+.
    // Old pages that still send a single 1-5 number (b.n) are kept, flagged at 1-2.
    const when = b.when === "after" ? "After" : "Before";
    let row;
    if (b.a === undefined && b.n !== undefined) {
      const n = Number(b.n);
      if (!(n >= 1 && n <= 5)) return out("bad");
      row = [n, "", "", "(old 1-5 gauge)", n <= 2 ? "YES" : ""];
    } else {
      const a = Number(b.a), p = Number(b.p), s = Number(b.s);
      if (!(a >= 1 && a <= 10 && p >= 1 && p <= 5 && s >= 1 && s <= 5)) return out("bad");
      row = [a, p, s, String(b.where || "").slice(0, 300), (p >= 2 || s >= 3) ? "YES" : ""];
    }
    const sh = ss.getSheetByName(ARM);
    replaceRow(sh, date, player, when);
    sh.insertRowAfter(1);
    sh.getRange(2, 1, 1, 9).setValues([[new Date(), date, player, when].concat(row)]);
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
  if (q.mine) { // Dec 28: a player's own charted bullpens (pitch locations only), no key
    const slug = String(q.mine).toLowerCase().replace(/[^a-z]/g, "").slice(0, 20), pre = "pens/" + slug + "_";
    const pens = rowsOf(ss.getSheetByName(DOCS), 2).filter(r => String(r[0]).indexOf(pre) === 0).map(r => { const d = safe(r[1]); return { date: d.date, p: d.p || [] }; });
    return json({ pens });
  }
  if (q.reflect) {
    if (String(q.key || "") !== coachKey()) return json({ denied: true });
    const rows = rowsOf(ss.getSheetByName(REF), 11).slice(0, 600);
    return json({ reflect: rows.map(r => ({ date: r[1], player: r[2], role: r[3], data: safe(r[10]) })) });
  }
  if (q.docs || q.doc || q.arm) {
    if (String(q.key || "") !== coachKey()) return json({ denied: true });
    if (q.arm) {
      const rows = rowsOf(ss.getSheetByName(ARM), 9).slice(0, 400);
      return json({ arm: rows.map(r => ({ date: r[1], player: r[2], when: r[3], a: Number(r[4]) || null, p: Number(r[5]) || null, s: Number(r[6]) || null, where: r[7], flag: r[8] === "YES" })) });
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
    // Dec 16: a perfect catcher night (6 of 6) = that night's best pitcher score
    const P = byDate[d].filter(x => !x.c), C = byDate[d].filter(x => x.c);
    const top = P.length ? Math.max.apply(null, P.map(x => x.s)) : 0;
    if (top) C.forEach(x => { x.s = Math.round(x.h / 6 * top); });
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
