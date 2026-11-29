// Dumps every Japanese string the site shows, plus known [word, reading] pairs, as JSON for furigana.py.
global.window = {};
const fs = require('fs'), d = __dirname + '/../';
for (const f of ['videos.js', 'breakdowns.js', 'easy.js', 'clips.js']) eval(fs.readFileSync(d + f, 'utf8'));
const texts = new Set(), pairs = [];
for (const v of window.VIDEOS) {
  [v.t, v.about].forEach(t => texts.add(t));
  v.stops.forEach((s, i) => {
    s.words.forEach(w => { pairs.push([w[0], w[1] || '']); if (w[3]) texts.add(w[3]); });
    s.qs.forEach(q => [q.q, q.a, ...q.opts, q.why || ''].forEach(t => texts.add(t)));
    (window.LINES[v.id + ':' + i] || []).forEach(l => { texts.add(l.ja); l.parts.forEach(p => { pairs.push([p[0], p[1] || '']); texts.add(p[2]); }); });
  });
}
let fix = {}; try { fix = JSON.parse(fs.readFileSync(__dirname + '/fix.json', 'utf8')); } catch (e) {}
console.log(JSON.stringify({ texts: [...texts].filter(Boolean), pairs, fix }));
