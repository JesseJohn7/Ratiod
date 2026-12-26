const css = `
.arena{position:fixed;inset:0;z-index:9;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:hidden;background:#14122b;color:#fff;font:40px Anton,Impact,sans-serif;text-align:center}
.arena svg{position:relative;width:100%;max-width:560px}
.lines{position:absolute;inset:-50%;background:repeating-conic-gradient(#fff2 0 2deg,transparent 2deg 9deg);animation:spin .5s steps(4) infinite}
.title{position:relative;padding:0 16px}
.idle{animation:idle .4s ease-in infinite alternate}
.win{animation:attack 2.5s forwards}
.lose{transform-origin:0 180px;animation:fall 2.5s forwards}
.hit{opacity:0;animation:hit .45s 3}
@keyframes spin{to{transform:rotate(9deg)}}
@keyframes idle{to{transform:translateX(25px)}}
@keyframes attack{10%,30%,50%{transform:translateX(60px)}20%,40%{transform:translateX(35px)}60%{transform:translateX(20px)}75%,100%{transform:translateX(60px)}}
@keyframes fall{10%,30%,50%{transform:translateX(-12px) rotate(-12deg)}20%,40%{transform:none}70%{transform:translateX(-10px)}100%{transform:rotate(-90deg)}}
@keyframes hit{50%{opacity:1}}
`;

function Stick({ x, dir, color, pic, mode }) {
  const id = 'head' + dir;
  return (
    <g transform={`translate(${x} 0) scale(${dir} 1)`}>
      <g className={mode}>
        <path
          d={`M0 68V125L-22 180M0 125L22 180M0 85L-20 115M0 85${mode === 'win' ? 'H38' : 'L22 100L34 80'}`}
          fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"
        />
        <clipPath id={id}><circle cy="48" r="20" /></clipPath>
        <circle cy="48" r="22" fill={color} />
        {pic && (
          <image href={pic} x="-20" y="28" width="40" height="40" clipPath={`url(#${id})`}
            transform={`scale(${dir} 1)`} />
        )}
      </g>
    </g>
  );
}

export default function Fight({ a, b, ko }) {
  const aWins = ko && ko.win.handle === ko.a.handle;
  const mode = isA => (!ko ? 'idle' : isA === aWins ? 'win' : 'lose');

  return (
    <div className="arena" role="status">
      <style>{css}</style>
      <div className="lines" />
      <div className="title">{ko ? `@${ko.win.handle} WINS!` : `@${a.replace('@', '')} VS @${b.replace('@', '')}`}</div>
      <svg viewBox="-50 0 400 200" aria-hidden="true">
        <Stick x={90} dir={1} color="#e8262f" pic={ko?.a.pic} mode={mode(true)} />
        <Stick x={210} dir={-1} color="#3b82f6" pic={ko?.b.pic} mode={mode(false)} />
        {ko && (
          <text className="hit" x={aWins ? 195 : 105} y="30" textAnchor="middle" fill="#ffe14a" fontSize="36">
            POW!
          </text>
        )}
      </svg>
    </div>
  );
}