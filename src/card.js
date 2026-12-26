const fmt = n => Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);
const rounds = [
  ['Clout', p => p.followers, fmt],
  ['Aura (followers per following)', p => p.followers / Math.max(p.following, 1), fmt],
  ['Grind (total posts)', p => p.posts, fmt],
  ['Pull (followers per post)', p => p.followers / Math.max(p.posts, 1), fmt],
  ['OG (year joined)', p => -(Date.parse(p.joined) || Date.now()), v => new Date(-v).getFullYear()]
];
export function draw(canvas, { a, b }) {
  const g = canvas.getContext('2d');
  const box = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const text = (t, x, y, size, c = '#14122b', w = 960) => { g.fillStyle = c; g.font = size + 'px Anton, Impact'; g.textAlign = 'center'; g.fillText(t, x, y, w); };
  let sa = 0, sb = 0;
  box('#ffe14a', 0, 0, 1080, 1350); box('#e8262f', 0, 0, 540, 220); box('#1d4ed8', 540, 0, 540, 220);
  text('@' + a.handle, 270, 140, 72, '#fff', 480); text('@' + b.handle, 810, 140, 72, '#fff', 480);
  rounds.forEach(([label, get, show], i) => {
    const va = get(a), vb = get(b), y = 320 + i * 160;
    if (va > vb) { sa++; box('#e8262f', 40, y - 10, 380, 100); }
    if (vb > va) { sb++; box('#1d4ed8', 660, y - 10, 380, 100); }
    text(label, 540, y - 25, 34);
    text(show(va), 230, y + 66, 76, va > vb ? '#fff' : '#14122b', 340);
    text(show(vb), 850, y + 66, 76, vb > va ? '#fff' : '#14122b', 340);
  });
  const win = sa === sb ? (a.followers >= b.followers ? a : b) : sa > sb ? a : b;
  box('#14122b', 0, 1080, 1080, 270);
  text('@' + win.handle + ' WINS ' + Math.max(sa, sb) + '–' + Math.min(sa, sb), 540, 1200, 96, '#ffe14a');
  text('Fight yours at ' + location.host, 540, 1295, 42, '#fff');
  return win;
}
