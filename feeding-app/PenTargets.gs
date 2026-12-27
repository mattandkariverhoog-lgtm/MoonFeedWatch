/* ---------- pen counts and feed targets (v17) ----------
   Counts: newest row on the DMI Counts tab dated today or earlier (written each morning by DairyComp Import).
   Target %: the "Target extra (%)" column on the Pens tab. Blank = no target shown for that pen. */
function penTargets_(ss, tz, today) {
  try { return readTargets_(ss, tz, today); } catch (e) { return null; }   // never block the feeder over this
}

function readTargets_(ss, tz, today) {
  const out = { countDate: '', counts: {}, pct: {} };

  const ps = ss.getSheetByName('Pens');
  if (ps) {
    const v = ps.getDataRange().getDisplayValues();
    const cPen = col_(v[0], 'pen'), cPct = col_(v[0], 'target extra');
    if (cPct >= 0) v.slice(1).forEach(function (r) {
      const name = String(r[cPen] || '').trim(), n = parseFloat(String(r[cPct]).replace(/[%\s]/g, ''));
      if (name && n >= 0) out.pct[name] = n;
    });
  }

  const dc = ss.getSheetByName('DMI Counts');
  if (dc && dc.getLastRow() > 2) {
    const v = dc.getRange(2, 1, dc.getLastRow() - 1, dc.getLastColumn()).getValues();
    const head = v[0].map(function (x) { return String(x).trim(); });
    let best = null;
    v.slice(1).forEach(function (r) {
      const d = day_(r[0], tz);
      if (d && d <= today && d >= out.countDate) { out.countDate = d; best = r; }
    });
    if (best) head.forEach(function (h, c) { if (c > 0 && h && num_(best[c]) > 0) out.counts[h] = num_(best[c]); });
  }
  return out;
}
