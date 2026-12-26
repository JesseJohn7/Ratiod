const css = `
.arena{position:fixed;inset:0;z-index:9;display:flex;flex-direction:column;justify-content:center;overflow:hidden;background:#14122b;color:#fff;font-family:Anton,Impact,sans-serif;text-align:center}
.lines{position:absolute;inset:-50%;background:repeating-conic-gradient(#fff2 0 2deg,transparent 2deg 9deg);animation:spin .5s steps(4) infinite}
.ring{position:relative;display:flex;justify-content:center;align-items:center}
.f{width:42%;max-width:200px;animation:lunge .6s ease-in infinite alternate}
.f.r{--dir:-1}
.f.r svg{transform:scaleX(-1)}
.boom{position:absolute;font-size:64px;color:#ffe14a;text-shadow:4px 4px 0 #e8262f;animation:boom .6s infinite alternate}
.bars{position:relative;display:flex;gap:16px;padding:16px}
.bars div{flex:1;min-width:0;font-size:24px;overflow:hidden}
.bars i{display:block;height:16px;border:3px solid #fff;background:#ffe14a;animation:drain 3s steps(8) forwards}
@keyframes spin{to{transform:rotate(9deg)}}
@keyframes lunge{from{transform:translateX(calc(var(--dir,1) * -30px))}to{transform:translateX(calc(var(--dir,1) * 20px)) rotate(calc(var(--dir,1) * 8deg))}}
@keyframes boom{0%,60%{opacity:0;transform:scale(.3)}100%{opacity:1;transform:scale(1.2) rotate(-10deg)}}
@keyframes drain{to{width:25%}}
@media (prefers-reduced-motion:reduce){.arena *{animation:none!important}.boom{opacity:0}}
`;

const Fighter = ({ color }) => (
  <svg viewBox="0 0 100 120" width="100%" aria-hidden="true">
    <path d="M22 40L14 12l18 12 6-22 12 20 16-18 2 22 18-8-12 28z" fill={color} />
    <circle cx="48" cy="44" r="20" fill="#ffd2a8" />
    <path d="M50 38l16 4M58 47h5" stroke="#14122b" strokeWidth="4" />
    <path d="M32 64h32l6 34H26z" fill={color} />
    <path d="M36 96l-10 22M60 96l14 20M56 72l30 2" stroke={color} strokeWidth="11" strokeLinecap="round" />
    <circle cx="90" cy="74" r="10" fill="#ffd2a8" />
  </svg>
);

export default function Fight({ a, b }) {
  return (
    <div className="arena" role="status" aria-label="Battle in progress">
      <style>{css}</style>
      <div className="lines" />
      <div className="bars">
        <div>@{a.replace('@', '')}<i /></div>
        <div>@{b.replace('@', '')}<i /></div>
      </div>
      <div className="ring">
        <div className="f"><Fighter color="#e8262f" /></div>
        <div className="f r"><Fighter color="#3b82f6" /></div>
        <span className="boom">POW!</span>
      </div>
    </div>
  );
}