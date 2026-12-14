import { useState } from "react";

type IconName =
  | "home"
  | "players"
  | "sessions"
  | "reports"
  | "settings"
  | "plus"
  | "search"
  | "bell"
  | "chevron"
  | "check"
  | "play"
  | "pause"
  | "back"
  | "forward"
  | "expand"
  | "download"
  | "share"
  | "info"
  | "trend";

const iconPaths: Record<IconName, React.ReactNode> = {
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M9 20v-6h6v6" /></>,
  players: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  sessions: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
  reports: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63h.02A1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9v.02A1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  check: <path d="m5 12 4 4L19 6" />,
  play: <path d="m8 5 11 7-11 7Z" />,
  pause: <><path d="M9 5v14M15 5v14" /></>,
  back: <><path d="m11 17-5-5 5-5M18 17l-5-5 5-5" /></>,
  forward: <><path d="m13 17 5-5-5-5M6 17l5-5-5-5" /></>,
  expand: <><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" /></>,
  download: <><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></>,
  share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7h.01" /></>,
  trend: <path d="m3 17 6-6 4 4 8-9M15 6h6v6" />,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  );
}

const metrics = [
  { label: "Head over front knee", value: "7.2 cm", target: "< 5 cm", score: 46, status: "Needs work", tone: "red" },
  { label: "Front knee angle", value: "136°", target: "135–150°", score: 74, status: "Good", tone: "green" },
  { label: "Normalised stride", value: "0.62×", target: "0.65–0.80×", score: 58, status: "Watch", tone: "amber" },
  { label: "Back elbow angle", value: "102°", target: "90–110°", score: 82, status: "Good", tone: "green" },
  { label: "Balance at impact", value: "84%", target: "> 80%", score: 84, status: "Good", tone: "green" },
];

const phases = ["Stance", "Backlift", "Front foot", "Impact", "Follow-through"];

function PlayerIllustration() {
  return (
    <svg className="player-figure" viewBox="0 0 500 420" role="img" aria-label="Pose analysis overlay on a cricket batter">
      <defs>
        <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d5ebff" /><stop offset="1" stopColor="#7db9eb" /></linearGradient>
        <filter id="shadow"><feDropShadow dx="0" dy="8" stdDeviation="8" floodOpacity=".28" /></filter>
      </defs>
      <g opacity=".6" stroke="#fff" strokeWidth="2"><path d="M82 350h335M108 368h281" /><path d="M124 350V202M142 350V202M160 350V202" /></g>
      <g filter="url(#shadow)">
        <path d="M287 79c8-27 39-31 58-15 14 12 10 47-10 58l-36-4c-13-8-17-24-12-39Z" fill="#c78461" />
        <path d="M286 76c8-31 50-39 66-11 4 7 4 17 1 25-12-9-38-14-66-6Z" fill="#18243b" />
        <path d="M298 113c-14 14-23 32-26 52l25 67 72-6 22-84c-29-19-55-29-93-29Z" fill="url(#shirt)" />
        <path d="M302 224c-11 22-15 48-16 82l31 2 31-83Z" fill="#f7f7f4" />
        <path d="M346 224c8 31 14 59 21 88l34-7-12-85Z" fill="#f7f7f4" />
        <path d="m288 302-28 84h30l29-78Z" fill="#e8edf1" />
        <path d="m366 303 13 84h31l-10-84Z" fill="#e8edf1" />
        <path d="M287 159c-31 21-48 41-68 69l22 15 60-56Z" fill="#bd7957" />
        <path d="M386 148c-9 22-23 41-43 64l20 18c27-22 44-41 57-63Z" fill="#bd7957" />
        <path d="m404 148 12 20 29-65-8-4Z" fill="#d8bb75" />
        <path d="m440 105-10-8 42-91 13 6Z" fill="#d7b16a" />
      </g>
      <g className="skeleton" fill="#d8ff3e" stroke="#d8ff3e" strokeWidth="3">
        <path d="m319 105 6 58-33 33-55 38M325 163l48 57 44-58M325 163l8 66-29 76-29 79M333 229l47 78 16 79" fill="none" />
        {[[319,105],[325,163],[292,196],[237,234],[373,220],[417,162],[333,229],[304,305],[275,384],[380,307],[396,386]].map(([x,y], i) => <circle key={i} cx={x} cy={y} r="6" stroke="#17231d" strokeWidth="2" />)}
      </g>
      <g fill="none" stroke="#d8ff3e" strokeWidth="2" strokeDasharray="5 5" opacity=".85"><path d="M304 305v-72M304 305h-81" /><path d="M268 292a37 37 0 0 1 36-25" /></g>
      <text x="238" y="276" fill="#d8ff3e" fontSize="15" fontWeight="700">136°</text>
    </svg>
  );
}

function App() {
  const [activeNav, setActiveNav] = useState("Sessions");
  const [phase, setPhase] = useState(3);
  const [playing, setPlaying] = useState(false);
  const [metric, setMetric] = useState(0);
  const [toast, setToast] = useState("");

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><span /></span><span>Cric<span>AI</span></span></div>
        <nav className="side-nav" aria-label="Primary navigation">
          {[
            ["Home", "home"], ["Players", "players"], ["Sessions", "sessions"], ["Reports", "reports"],
          ].map(([label, icon]) => (
            <button key={label} className={activeNav === label ? "active" : ""} onClick={() => setActiveNav(label)}>
              <Icon name={icon as IconName} /> <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button onClick={() => notify("Settings opened")}><Icon name="settings" /><span>Settings</span></button>
          <div className="coach-card">
            <div className="avatar">AK</div>
            <div><strong>Coach Kamran</strong><span>Northside Academy</span></div>
            <Icon name="chevron" size={16} />
          </div>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div className="mobile-brand brand"><span className="brand-mark"><span /></span><span>Cric<span>AI</span></span></div>
          <label className="search"><Icon name="search" size={18} /><input aria-label="Search players or sessions" placeholder="Search players or sessions" /></label>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications"><Icon name="bell" size={19} /><i /></button>
            <button className="new-session" onClick={() => notify("New session ready to record")}><Icon name="plus" size={18} /> New session</button>
          </div>
        </header>

        <div className="content">
          <div className="breadcrumbs"><span>Sessions</span><Icon name="chevron" size={14} /><span>Ahmed Raza</span><Icon name="chevron" size={14} /><strong>Cover drive analysis</strong></div>

          <section className="page-heading">
            <div>
              <div className="eyebrow"><span>ANALYSIS COMPLETE</span><span className="capture-ok"><Icon name="check" size={12} /> Capture quality passed</span></div>
              <h1>Cover drive analysis</h1>
              <p>Ahmed Raza <i /> 14 Mar 2025, 4:32 PM <i /> Side-on · 60 fps</p>
            </div>
            <div className="heading-actions">
              <button onClick={() => notify("Share link copied")}><Icon name="share" size={17} /> Share</button>
              <button onClick={() => notify("Report download started")}><Icon name="download" size={17} /> Download report</button>
            </div>
          </section>

          <div className="workspace">
            <section className="video-card">
              <div className="video-stage">
                <div className="field-lines" />
                <div className="camera-badge"><span /> SIDE-ON CAMERA</div>
                <div className="frame-badge">FRAME 168 · IMPACT</div>
                <PlayerIllustration />
                <button className="expand" aria-label="Expand video"><Icon name="expand" /></button>
              </div>
              <div className="timeline-wrap">
                <div className="phase-tabs">
                  {phases.map((name, index) => <button key={name} className={phase === index ? "active" : ""} onClick={() => setPhase(index)}><span>{index + 1}</span>{name}</button>)}
                </div>
                <div className="timeline">
                  <span>0:00</span>
                  <div className="track" onClick={(e) => setPhase(Math.min(4, Math.floor((e.nativeEvent.offsetX / e.currentTarget.clientWidth) * 5)))}>
                    <div className="track-fill" style={{ width: `${(phase + 0.5) * 20}%` }} />
                    {[10, 30, 50, 70, 90].map((left, i) => <i key={left} style={{ left: `${left}%` }} className={phase === i ? "current" : ""} />)}
                  </div>
                  <span>0:04</span>
                </div>
                <div className="playback">
                  <span>0.25×</span><span className="speed-active">0.5×</span><span>1×</span>
                  <div>
                    <button aria-label="Previous frame" onClick={() => setPhase(Math.max(0, phase - 1))}><Icon name="back" size={18} /></button>
                    <button className="play" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)}><Icon name={playing ? "pause" : "play"} size={19} /></button>
                    <button aria-label="Next frame" onClick={() => setPhase(Math.min(4, phase + 1))}><Icon name="forward" size={18} /></button>
                  </div>
                  <button className="overlay-toggle"><i /> Pose overlay</button>
                </div>
              </div>
            </section>

            <aside className="analysis-panel">
              <div className="score-card">
                <div>
                  <span>TECHNIQUE SCORE <Icon name="info" size={14} /></span>
                  <strong>72<small>/100</small></strong>
                  <p><Icon name="trend" size={15} /> 6 points since last session</p>
                </div>
                <div className="score-ring"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="32" /><circle className="progress" cx="40" cy="40" r="32" /></svg><span>B+</span></div>
              </div>

              <div className="panel-title"><div><span>IMPACT PHASE</span><h2>Technique metrics</h2></div><span>3 of 5 on target</span></div>
              <div className="metrics">
                {metrics.map((item, index) => (
                  <button key={item.label} className={`metric ${metric === index ? "selected" : ""}`} onClick={() => setMetric(index)}>
                    <div className="metric-top"><span>{item.label}</span><b className={item.tone}>{item.status}</b></div>
                    <div className="metric-value"><strong>{item.value}</strong><span>Target {item.target}</span></div>
                    <div className="bar"><i className={item.tone} style={{ width: `${item.score}%` }} /></div>
                  </button>
                ))}
              </div>
            </aside>
          </div>

          <section className="insight-section">
            <div className="section-heading">
              <div><span>COACH-VETTED FEEDBACK</span><h2>Top priorities for Ahmed</h2></div>
              <button onClick={() => notify("Full report opened")}>View full report <Icon name="chevron" size={15} /></button>
            </div>
            <div className="insight-grid">
              <article className="priority-card urgent">
                <div className="priority-number">01</div>
                <div><span className="tag">AT IMPACT</span><h3>Keep your head inside the front knee</h3><p>Your head drifts 7.2 cm past your base, which makes balance and contact less consistent.</p><button onClick={() => { setMetric(0); setPhase(3); window.scrollTo({ top: 0, behavior: "smooth" }); }}><Icon name="play" size={14} /> See evidence frame</button></div>
              </article>
              <article className="priority-card">
                <div className="priority-number">02</div>
                <div><span className="tag">FRONT-FOOT MOVEMENT</span><h3>Add a little more intent to your stride</h3><p>Your stride is slightly short for this delivery. Aim for a smooth step without overreaching.</p><button onClick={() => notify("Drill added to Ahmed’s plan")}><Icon name="plus" size={14} /> Add marker stride drill</button></div>
              </article>
              <article className="progress-card">
                <span>8-WEEK PROGRESS</span>
                <div className="progress-head"><strong>+11</strong><span>Technique<br />score</span></div>
                <svg viewBox="0 0 300 74" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#bfe334" stopOpacity=".28" /><stop offset="1" stopColor="#bfe334" stopOpacity="0" /></linearGradient></defs><path d="M0 61 C38 66 48 49 78 51 S118 40 144 43 S184 28 215 31 S250 17 300 10 V74 H0Z" fill="url(#area)" /><path d="M0 61 C38 66 48 49 78 51 S118 40 144 43 S184 28 215 31 S250 17 300 10" fill="none" stroke="#9fbe27" strokeWidth="3" /><circle cx="300" cy="10" r="5" fill="#d8ff3e" stroke="#183229" strokeWidth="3" /></svg>
                <p>Meaningful improvement detected above the measured noise floor.</p>
              </article>
            </div>
          </section>
        </div>
      </main>
      {toast && <div className="toast"><Icon name="check" size={16} />{toast}</div>}
    </div>
  );
}

export default App;
