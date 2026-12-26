import { useEffect, useRef, useState } from 'react';
import { draw } from './card.js';
import Fight from './Fight.jsx';

const query = new URLSearchParams(location.search);
const wait = ms => new Promise(done => setTimeout(done, ms));

export default function App() {
  const [a, setA] = useState(query.get('a') || '');
  const [b, setB] = useState(query.get('b') || '');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [ko, setKo] = useState(null);
  const [result, setResult] = useState(null);
  const [winner, setWinner] = useState(null);
  const canvas = useRef(null);

  useEffect(() => {
    if (!result) return;
    document.fonts.load('80px Anton').then(() => {
      setWinner(draw(canvas.current, result));
      canvas.current.scrollIntoView({ behavior: 'smooth' });
      window.mindcase?.finish(); // user got their result
    });
  }, [result]);

  const link = () => `${location.origin}/?a=${result.b.handle}&b=${result.a.handle}`;

  async function fight(e) {
    e.preventDefault();
    window.mindcase?.start(); // user started a battle
    setBusy(true);
    setResult(null);
    setWinner(null);
    setMsg('');
    try {
      const [r] = await Promise.all([
        fetch('/api/battle?' + new URLSearchParams({ a, b })),
        wait(1500)
      ]);
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setKo({ ...d, win: draw(document.createElement('canvas'), d) });
      await wait(2800);
      setResult(d);
    } catch (err) {
      setMsg(err.message || 'Something broke. Try again.');
    }
    setKo(null);
    setBusy(false);
  }

  function share() {
    canvas.current.toBlob(async blob => {
      const file = new File([blob], 'ratiod.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] }))
        return navigator.share({ files: [file], text: 'Rematch? ' + link() }).catch(() => {});
      const el = document.createElement('a');
      el.href = URL.createObjectURL(blob);
      el.download = file.name;
      el.click();
    });
  }

  const post = () => open('https://x.com/intent/post?text=' + encodeURIComponent(
    `@${result.a.handle} vs @${result.b.handle}: @${winner.handle} takes it. Rematch? ${link()}`));

  return (
    <main>
      {busy && <Fight a={a} b={b} ko={ko} />}
      <h1>RATIOD</h1>
      <p>Two X accounts. Four rounds. One winner.</p>
      <form onSubmit={fight}>
        <input id="a" value={a} onChange={e => setA(e.target.value)} placeholder="@you" aria-label="Your X handle" required />
        <input id="b" value={b} onChange={e => setB(e.target.value)} placeholder="@your rival" aria-label="Rival X handle" required />
        <button disabled={busy}>Fight</button>
      </form>
      <p role="status">{msg}</p>
      {result && (
        <section>
          <canvas ref={canvas} width="1080" height="1350" aria-label="Battle result card" />
          <button onClick={share} disabled={!winner}>Share the result</button>
          <button onClick={post} disabled={!winner}>Call them out on X</button>
        </section>
      )}
      <p><small>Privacy: the Mindcase badge runs a quick bot check and stores a scrambled IP address to count users.</small></p>
    </main>
  );
}