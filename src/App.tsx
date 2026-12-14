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

const players = [
  { name: "Ahmed Raza", initials: "AR", age: "U16", hand: "Right hand", sessions: 18, score: 72, delta: 6, color: "blue" },
  { name: "Zain Malik", initials: "ZM", age: "U19", hand: "Left hand", sessions: 24, score: 81, delta: 3, color: "mint" },
  { name: "Saad Ali", initials: "SA", age: "U14", hand: "Right hand", sessions: 11, score: 64, delta: 8, color: "orange" },
  { name: "Hamza Khan", initials: "HK", age: "Senior", hand: "Right hand", sessions: 31, score: 86, delta: 2, color: "violet" },
  { name: "Bilal Ahmed", initials: "BA", age: "U16", hand: "Left hand", sessions: 9, score: 69, delta: 5, color: "rose" },
  { name: "Omar Farooq", initials: "OF", age: "U14", hand: "Right hand", sessions: 7, score: 61, delta: 4, color: "sand" },
];

const sessionRows = [
  { player: "Ahmed Raza", initials: "AR", shot: "Cover drive", date: "14 Mar 2025", quality: "Passed", score: 72, status: "Complete", color: "blue" },
  { player: "Zain Malik", initials: "ZM", shot: "Pull shot", date: "13 Mar 2025", quality: "Passed", score: 84, status: "Complete", color: "mint" },
  { player: "Saad Ali", initials: "SA", shot: "Front-foot defence", date: "12 Mar 2025", quality: "Warning", score: 64, status: "Review", color: "orange" },
  { player: "Hamza Khan", initials: "HK", shot: "Straight drive", date: "11 Mar 2025", quality: "Passed", score: 88, status: "Complete", color: "violet" },
  { player: "Bilal Ahmed", initials: "BA", shot: "Square cut", date: "10 Mar 2025", quality: "Passed", score: 69, status: "Complete", color: "rose" },
  { player: "Omar Farooq", initials: "OF", shot: "Back-foot defence", date: "9 Mar 2025", quality: "Warning", score: 61, status: "Review", color: "sand" },
];

function MiniTrend({ values, good = true }: { values: number[]; good?: boolean }) {
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 100},${42 - v * .34}`).join(" ");
  return <svg className="mini-trend" viewBox="0 0 100 48" preserveAspectRatio="none"><polyline points={points} fill="none" stroke={good ? "#7d9d16" : "#df756b"} strokeWidth="2.4" vectorEffect="non-scaling-stroke" /></svg>;
}

function DashboardPage({ openSession, openPlayer, notify }: { openSession: () => void; openPlayer: () => void; notify: (s: string) => void }) {
  return (
    <div className="prototype-page">
      <div className="welcome-row">
        <div><span className="page-kicker">MONDAY, 17 MARCH</span><h1>Good morning, Coach Kamran</h1><p>Here’s what’s happening across Northside Academy today.</p></div>
        <button className="primary-action" onClick={() => notify("New session ready to record")}><Icon name="plus" size={17} /> Start new analysis</button>
      </div>
      <div className="stat-grid">
        <article><span>ACTIVE PLAYERS</span><div><strong>24</strong><i className="positive">+3 this month</i></div><div className="stat-icon"><Icon name="players" /></div></article>
        <article><span>SESSIONS THIS WEEK</span><div><strong>18</strong><i className="positive">+12% vs last week</i></div><MiniTrend values={[20, 35, 29, 48, 41, 65, 70]} /></article>
        <article><span>AVG. TECHNIQUE SCORE</span><div><strong>74.6</strong><i className="positive">+4.2 points</i></div><MiniTrend values={[35, 38, 42, 39, 52, 59, 68]} /></article>
        <article><span>REPORTS TO REVIEW</span><div><strong>5</strong><i className="neutral">2 high priority</i></div><div className="stat-icon alert"><Icon name="reports" /></div></article>
      </div>
      <div className="dashboard-grid">
        <section className="surface recent-sessions">
          <div className="surface-head"><div><h2>Recent sessions</h2><p>Latest analysis from your players</p></div><button onClick={openSession}>View all <Icon name="chevron" size={14} /></button></div>
          <div className="compact-table">
            {sessionRows.slice(0, 4).map((s, index) => (
              <button className="table-row" key={s.player} onClick={index === 0 ? openSession : () => notify(`${s.player}'s analysis opened`)}>
                <span className={`person-avatar ${s.color}`}>{s.initials}</span><span className="row-person"><strong>{s.player}</strong><small>{s.shot} · {s.date}</small></span>
                <span className="quality-pill"><i />{s.quality}</span><strong className="row-score">{s.score}<small>/100</small></strong><Icon name="chevron" size={15} />
              </button>
            ))}
          </div>
        </section>
        <section className="surface attention-card">
          <div className="surface-head"><div><h2>Needs attention</h2><p>Priorities across your squad</p></div><span className="count-badge">4</span></div>
          <div className="attention-list">
            <button onClick={openPlayer}><span className="severity high" /><div><strong>Head position at impact</strong><p>Ahmed Raza · 3 sessions flagged</p></div><Icon name="chevron" size={14} /></button>
            <button onClick={() => notify("Saad’s priority opened")}><span className="severity medium" /><div><strong>Short front-foot stride</strong><p>Saad Ali · 2 sessions flagged</p></div><Icon name="chevron" size={14} /></button>
            <button onClick={() => notify("Bilal’s priority opened")}><span className="severity medium" /><div><strong>Backlift alignment</strong><p>Bilal Ahmed · New observation</p></div><Icon name="chevron" size={14} /></button>
          </div>
          <div className="coach-tip"><Icon name="info" size={16} /><p><strong>Coach tip</strong>Three players share a stride-length issue. Consider a group marker-drill session.</p></div>
        </section>
      </div>
      <div className="dashboard-grid lower">
        <section className="surface squad-progress">
          <div className="surface-head"><div><h2>Squad progress</h2><p>Average technique score · Last 8 weeks</p></div><select aria-label="Squad filter"><option>All players</option><option>U14</option><option>U16</option></select></div>
          <div className="chart-wrap">
            <div className="chart-y"><span>90</span><span>80</span><span>70</span><span>60</span></div>
            <svg viewBox="0 0 600 150" preserveAspectRatio="none"><defs><linearGradient id="dashArea" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#b9d93b" stopOpacity=".28" /><stop offset="1" stopColor="#b9d93b" stopOpacity="0" /></linearGradient></defs><g stroke="#e9ece9" strokeWidth="1"><path d="M0 15H600M0 55H600M0 95H600M0 135H600" /></g><path d="M0 126 C70 117 85 121 145 100 S235 102 290 74 S390 73 445 48 S535 45 600 22 V150H0Z" fill="url(#dashArea)" /><path d="M0 126 C70 117 85 121 145 100 S235 102 290 74 S390 73 445 48 S535 45 600 22" fill="none" stroke="#8ca91f" strokeWidth="3" vectorEffect="non-scaling-stroke" /><circle cx="600" cy="22" r="5" fill="#d8ff3e" stroke="#173d33" strokeWidth="3" /></svg>
            <div className="chart-x"><span>27 Jan</span><span>10 Feb</span><span>24 Feb</span><span>10 Mar</span><span>17 Mar</span></div>
          </div>
        </section>
        <section className="surface capture-summary">
          <div className="surface-head"><div><h2>Capture quality</h2><p>Last 30 sessions</p></div></div>
          <div className="donut-row"><div className="donut"><span>87%<small>passed</small></span></div><div className="donut-legend"><p><i className="pass" />Passed <strong>26</strong></p><p><i className="warn" />Warning <strong>3</strong></p><p><i className="reject" />Rejected <strong>1</strong></p></div></div>
          <button onClick={() => notify("Capture protocol opened")}>View capture protocol <Icon name="chevron" size={14} /></button>
        </section>
      </div>
    </div>
  );
}

function PlayersPage({ openPlayer, notify }: { openPlayer: () => void; notify: (s: string) => void }) {
  const [filter, setFilter] = useState("All players");
  return (
    <div className="prototype-page">
      <div className="list-heading"><div><span className="page-kicker">ACADEMY ROSTER</span><h1>Players</h1><p>Manage players, monitor development, and review their latest work.</p></div><button className="primary-action" onClick={() => notify("Player invitation link copied")}><Icon name="plus" size={17} /> Add player</button></div>
      <div className="toolbar">
        <label><Icon name="search" size={17} /><input placeholder="Search by player name" /></label>
        <div className="filter-tabs">{["All players", "U14", "U16", "U19", "Senior"].map(x => <button className={filter === x ? "active" : ""} onClick={() => setFilter(x)} key={x}>{x}</button>)}</div>
        <button className="filter-button">Recently active <span>⌄</span></button>
      </div>
      <div className="player-grid">
        {players.filter(p => filter === "All players" || p.age === filter).map((p, index) => (
          <article className="player-card" key={p.name} onClick={index === 0 ? openPlayer : () => notify(`${p.name}'s profile opened`)}>
            <div className="player-card-top"><span className={`person-avatar large ${p.color}`}>{p.initials}</span><button aria-label="Player options">•••</button></div>
            <h2>{p.name}</h2><p>{p.age} <i /> {p.hand}</p>
            <div className="player-score"><div><span>LATEST SCORE</span><strong>{p.score}<small>/100</small></strong></div><div className="change positive"><Icon name="trend" size={14} />+{p.delta}</div></div>
            <MiniTrend values={[30, 38, 34, 48, 51, 61, p.score]} />
            <div className="player-card-foot"><span>{p.sessions} sessions</span><span>Active 2d ago</span></div>
          </article>
        ))}
      </div>
    </div>
  );
}

function SessionsPage({ openAnalysis, notify }: { openAnalysis: () => void; notify: (s: string) => void }) {
  return (
    <div className="prototype-page">
      <div className="list-heading"><div><span className="page-kicker">VIDEO ANALYSIS</span><h1>Sessions</h1><p>Review uploads, capture quality, and completed technique analysis.</p></div><button className="primary-action" onClick={() => notify("New session ready to record")}><Icon name="plus" size={17} /> New session</button></div>
      <div className="session-summary">
        <div><span>ALL SESSIONS</span><strong>128</strong></div><div><span>THIS MONTH</span><strong>34</strong><small>+18%</small></div><div><span>PROCESSING</span><strong>2</strong><small className="processing-dot">In queue</small></div><div><span>CAPTURE PASS RATE</span><strong>89%</strong><small>+4%</small></div>
      </div>
      <section className="surface data-surface">
        <div className="data-toolbar"><label><Icon name="search" size={16} /><input placeholder="Search sessions" /></label><div><button>Shot type ⌄</button><button>Date ⌄</button><button>Quality ⌄</button></div></div>
        <div className="session-table-head"><span>PLAYER</span><span>SHOT TYPE</span><span>DATE</span><span>CAPTURE</span><span>SCORE</span><span>STATUS</span><span /></div>
        {sessionRows.map((s, index) => (
          <button className="session-data-row" key={s.player} onClick={index === 0 ? openAnalysis : () => notify(`${s.player}'s session opened`)}>
            <span className="player-cell"><i className={`person-avatar ${s.color}`}>{s.initials}</i><strong>{s.player}</strong></span><span>{s.shot}</span><span>{s.date}</span>
            <span className={`table-status ${s.quality.toLowerCase()}`}><i />{s.quality}</span><strong>{s.score}<small>/100</small></strong><span className={`review-status ${s.status.toLowerCase()}`}>{s.status}</span><Icon name="chevron" size={15} />
          </button>
        ))}
        <div className="pagination"><span>Showing 1–6 of 128 sessions</span><div><button disabled>‹</button><button className="active">1</button><button>2</button><button>3</button><button>…</button><button>22</button><button>›</button></div></div>
      </section>
    </div>
  );
}

function ReportsPage({ notify }: { notify: (s: string) => void }) {
  const [tab, setTab] = useState("Ready to share");
  return (
    <div className="prototype-page">
      <div className="list-heading"><div><span className="page-kicker">COACH REVIEW</span><h1>Reports</h1><p>Review coach-vetted insights before sharing them with players.</p></div><button className="secondary-action" onClick={() => notify("Report archive downloaded")}><Icon name="download" size={16} /> Export archive</button></div>
      <div className="report-tabs">{["Ready to share", "Needs review", "Shared"].map((x, i) => <button key={x} className={tab === x ? "active" : ""} onClick={() => setTab(x)}>{x}<span>{[12,5,86][i]}</span></button>)}</div>
      <div className="reports-layout">
        <section className="report-list">
          {sessionRows.slice(tab === "Shared" ? 1 : 0, tab === "Shared" ? 5 : 4).map((s, i) => (
            <article className={i === 0 ? "selected" : ""} key={s.player}>
              <span className={`person-avatar ${s.color}`}>{s.initials}</span><div><h3>{s.player}</h3><p>{s.shot} · {s.date}</p><span className="mini-issue">{i + 2} technique flags</span></div><strong>{s.score}<small>/100</small></strong><Icon name="chevron" size={16} />
            </article>
          ))}
        </section>
        <section className="report-preview surface">
          <div className="report-preview-head"><div><span>REPORT PREVIEW</span><h2>Ahmed’s cover drive</h2><p>Session on 14 March 2025</p></div><div className="report-score"><strong>72</strong><span>TECHNIQUE<br />SCORE</span></div></div>
          <div className="preview-frame"><div className="frame-ground" /><PlayerIllustration /><span>IMPACT · FRAME 168</span></div>
          <div className="report-priorities"><span>TOP PRIORITIES</span><div><i>1</i><p><strong>Head position</strong>Keep your head inside the front knee at impact.</p></div><div><i>2</i><p><strong>Stride intent</strong>Add a little more intent to your front-foot movement.</p></div><div><i>3</i><p><strong>Maintain balance</strong>Hold your finishing shape for one extra second.</p></div></div>
          <div className="report-actions"><button onClick={() => notify("Report marked for changes")}>Request changes</button><button onClick={() => notify("Report shared with Ahmed")}><Icon name="share" size={15} /> Approve & share</button></div>
        </section>
      </div>
    </div>
  );
}

function PlayerDetail({ openAnalysis, back, notify }: { openAnalysis: () => void; back: () => void; notify: (s: string) => void }) {
  return (
    <div className="prototype-page">
      <button className="back-link" onClick={back}>← Back to players</button>
      <section className="player-profile surface">
        <span className="person-avatar profile blue">AR</span><div className="profile-copy"><span>PLAYER PROFILE</span><h1>Ahmed Raza</h1><p>U16 · Right-handed batter · Joined Sep 2024</p></div>
        <div className="profile-stats"><div><span>SESSIONS</span><strong>18</strong></div><div><span>LATEST SCORE</span><strong>72</strong></div><div><span>8-WEEK CHANGE</span><strong className="positive">+11</strong></div></div>
        <button className="primary-action" onClick={() => notify("Session set up for Ahmed")}><Icon name="plus" size={16} /> New session</button>
      </section>
      <div className="player-detail-grid">
        <section className="surface development-card"><div className="surface-head"><div><h2>Technique development</h2><p>Score trend across 18 sessions</p></div><select><option>Last 8 weeks</option></select></div>
          <div className="chart-wrap detail-chart"><div className="chart-y"><span>90</span><span>80</span><span>70</span><span>60</span></div><svg viewBox="0 0 600 170" preserveAspectRatio="none"><g stroke="#e9ece9"><path d="M0 15H600M0 60H600M0 105H600M0 150H600" /></g><path d="M0 148 C60 141 90 124 145 130 S220 103 285 110 S365 75 425 82 S510 44 600 30" fill="none" stroke="#8da923" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg></div>
        </section>
        <section className="surface focus-card"><div className="surface-head"><div><h2>Current focus</h2><p>Coach-assigned priorities</p></div></div><div className="focus-item"><span className="focus-index">1</span><div><strong>Head position at impact</strong><p>Marker head-stability drill · 3× weekly</p><span>IN PROGRESS</span></div></div><div className="focus-item"><span className="focus-index">2</span><div><strong>Front-foot stride</strong><p>Stride marker drill · 2× weekly</p><span>IN PROGRESS</span></div></div><button onClick={() => notify("Development plan opened")}>Manage development plan <Icon name="chevron" size={14} /></button></section>
      </div>
      <section className="surface player-history"><div className="surface-head"><div><h2>Session history</h2><p>Ahmed’s recent analysis</p></div><button onClick={openAnalysis}>View all</button></div>
        {sessionRows.filter(s => s.player === "Ahmed Raza").concat([{...sessionRows[0], shot: "Front-foot defence", date: "6 Mar 2025", score: 68},{...sessionRows[0], shot: "Straight drive", date: "27 Feb 2025", score: 66}]).map((s, i) => <button className="history-row" key={i} onClick={openAnalysis}><span className="shot-thumb"><Icon name="play" size={14} /></span><span><strong>{s.shot}</strong><small>{s.date} · Side-on · 60 fps</small></span><span className="quality-pill"><i />Passed</span><strong>{s.score}<small>/100</small></strong><Icon name="chevron" size={15} /></button>)}
      </section>
    </div>
  );
}

function SettingsPage({ notify }: { notify: (s: string) => void }) {
  const [section, setSection] = useState("Academy profile");
  const [blur, setBlur] = useState(true);
  return (
    <div className="prototype-page">
      <div className="list-heading"><div><span className="page-kicker">WORKSPACE</span><h1>Settings</h1><p>Manage your academy, members, capture preferences, and privacy.</p></div></div>
      <div className="settings-layout">
        <nav className="settings-nav">{["Academy profile", "Team members", "Capture & analysis", "Consent & privacy", "Notifications"].map(x => <button className={section === x ? "active" : ""} onClick={() => setSection(x)} key={x}>{x}<Icon name="chevron" size={14} /></button>)}</nav>
        <section className="surface settings-panel">
          <div><span className="page-kicker">{section.toUpperCase()}</span><h2>{section}</h2><p>{section === "Academy profile" ? "Update the details shown to your coaches, players, and parents." : "Configure this area for everyone in your academy workspace."}</p></div>
          {section === "Academy profile" ? <>
            <div className="academy-logo">NA<span>Change logo</span></div>
            <div className="form-grid"><label>Academy name<input defaultValue="Northside Cricket Academy" /></label><label>Primary contact<input defaultValue="Coach Kamran" /></label><label>Contact email<input defaultValue="kamran@northside.academy" /></label><label>Time zone<select defaultValue="Pakistan"><option>Pakistan</option><option>United Kingdom</option></select></label><label className="full">Academy location<input defaultValue="Lahore, Pakistan" /></label></div>
          </> : <>
            <div className="setting-row"><div><strong>Face blurring</strong><p>Automatically blur faces in shared reports and exports.</p></div><button className={`switch ${blur ? "on" : ""}`} onClick={() => setBlur(!blur)}><i /></button></div>
            <div className="setting-row"><div><strong>Require coach approval</strong><p>Reports must be reviewed before players can access them.</p></div><button className="switch on"><i /></button></div>
            <div className="setting-row"><div><strong>Player-level consent tracking</strong><p>Prompt for guardian consent when adding players under 18.</p></div><button className="switch on"><i /></button></div>
          </>}
          <div className="settings-save"><button>Cancel</button><button onClick={() => notify("Settings saved successfully")}>Save changes</button></div>
        </section>
      </div>
    </div>
  );
}

function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [subView, setSubView] = useState("list");
  const [phase, setPhase] = useState(3);
  const [playing, setPlaying] = useState(false);
  const [metric, setMetric] = useState(0);
  const [toast, setToast] = useState("");
  const [newSessionOpen, setNewSessionOpen] = useState(false);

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
            <button key={label} className={activeNav === label ? "active" : ""} onClick={() => { setActiveNav(label); setSubView("list"); window.scrollTo(0, 0); }}>
              <Icon name={icon as IconName} /> <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className={activeNav === "Settings" ? "active" : ""} onClick={() => { setActiveNav("Settings"); setSubView("list"); }}><Icon name="settings" /><span>Settings</span></button>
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
            <button className="new-session" onClick={() => setNewSessionOpen(true)}><Icon name="plus" size={18} /> New session</button>
          </div>
        </header>

        <div className="content">
          {activeNav === "Home" ? (
            <DashboardPage
              openSession={() => { setActiveNav("Sessions"); setSubView("list"); }}
              openPlayer={() => { setActiveNav("Players"); setSubView("player"); }}
              notify={notify}
            />
          ) : activeNav === "Players" && subView === "player" ? (
            <PlayerDetail
              back={() => setSubView("list")}
              openAnalysis={() => { setActiveNav("Sessions"); setSubView("analysis"); window.scrollTo(0, 0); }}
              notify={notify}
            />
          ) : activeNav === "Players" ? (
            <PlayersPage openPlayer={() => { setSubView("player"); window.scrollTo(0, 0); }} notify={notify} />
          ) : activeNav === "Sessions" && subView !== "analysis" ? (
            <SessionsPage openAnalysis={() => { setSubView("analysis"); window.scrollTo(0, 0); }} notify={notify} />
          ) : activeNav === "Reports" ? (
            <ReportsPage notify={notify} />
          ) : activeNav === "Settings" ? (
            <SettingsPage notify={notify} />
          ) : (
          <>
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
          </>
          )}
        </div>
      </main>
      {newSessionOpen && (
        <div className="modal-backdrop" onMouseDown={() => setNewSessionOpen(false)}>
          <section className="new-session-modal" onMouseDown={(e) => e.stopPropagation()}>
            <div className="modal-head"><div><span className="page-kicker">NEW ANALYSIS</span><h2>Start a new session</h2><p>Choose a player and upload or record their shot.</p></div><button onClick={() => setNewSessionOpen(false)}>×</button></div>
            <label>Player<select defaultValue=""><option value="" disabled>Select a player</option>{players.map(p => <option key={p.name}>{p.name}</option>)}</select></label>
            <label>Shot type<select><option>Auto-detect shot type</option><option>Cover drive</option><option>Straight drive</option><option>Defence</option><option>Pull shot</option><option>Square cut</option></select></label>
            <button className="upload-zone" onClick={() => notify("Video picker opened")}><span><Icon name="plus" size={23} /></span><strong>Upload a batting clip</strong><p>MP4 or MOV · Up to 60 seconds · 30 or 60 fps</p></button>
            <div className="capture-guidance"><Icon name="info" size={17} /><p><strong>For best results</strong>Position the phone side-on, keep the full batter visible, and use a stable surface.</p></div>
            <div className="modal-actions"><button onClick={() => setNewSessionOpen(false)}>Cancel</button><button onClick={() => { setNewSessionOpen(false); setActiveNav("Sessions"); setSubView("list"); notify("Video added to the processing queue"); }}>Continue to quality check</button></div>
          </section>
        </div>
      )}
      {toast && <div className="toast"><Icon name="check" size={16} />{toast}</div>}
    </div>
  );
}

export default App;
