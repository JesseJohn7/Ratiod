const BASE = 'https://api.mindcase.co/v1';
const cache = new Map(), hits = new Map();
const call = async (path, opts = {}) => {
  const r = await fetch(BASE + path, { ...opts, headers: { Authorization: `Bearer ${process.env.MINDCASE_API_KEY}`, 'Content-Type': 'application/json' } });
  if (!r.ok) throw new Error(`Mindcase ${r.status}: ${await r.text()}`);
  return r.json();
};
async function profile(handle) {
  const key = handle.toLowerCase(), old = cache.get(key);
  if (old && Date.now() - old.at < 864e5) return old.p;
  let j = await call('/data/twitter/profiles/run?wait=true', { method: 'POST', body: JSON.stringify({ params: { inputs: [handle], maxResults: 1 } }) });
  for (let i = 0; i < 20 && j.job_id && ['queued', 'running'].includes(j.status); i++) {
    await new Promise(s => setTimeout(s, 1500));
    j = await call(`/jobs/${j.job_id}`);
    if (j.status === 'completed' && !j.data) j = await call(`/jobs/${j.job_id}/results`);
  }
  const row = (j.data || [])[0];
  if (!row || String(row.username).replace('@', '').toLowerCase() !== key) return null;
  const p = { handle: String(row.username).replace('@', ''), name: row.displayName || handle, pic: row.profilePicture || '',
    followers: +row.followers || 0, following: +row.following || 0, posts: +(row.tweets ?? row.tweetCount) || 0, joined: row.joinedTwitter || '' };
  cache.set(key, { at: Date.now(), p });
  return p;
}
export default async function handler(req, res) {
  const clean = v => String(v || '').trim().replace(/^@/, '');
  const a = clean(req.query.a), b = clean(req.query.b);
  if (![a, b].every(h => /^\w{1,15}$/.test(h)) || a.toLowerCase() === b.toLowerCase())
    return res.status(400).json({ error: 'Enter two different X handles.' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0], now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 6e5);
  if (recent.length >= 15) return res.status(429).json({ error: 'Too many battles. Try again in 10 minutes.' });
  hits.set(ip, [...recent, now]);
  try {
    const [x, y] = await Promise.all([profile(a), profile(b)]);
    if (!x || !y) return res.status(404).json({ error: `Couldn’t find @${!x ? a : b}. Check the spelling.` });
    res.json({ a: x, b: y });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: 'The ref dropped the data. Try again.' });
  }
}
