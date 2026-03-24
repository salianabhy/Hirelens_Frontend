import { useState, useEffect } from 'react';
import Icon from '../components/Icon';
import Btn from '../components/Btn';
import Badge from '../components/Badge';
import ProgressRow from '../components/ProgressRow';

const SIDE_NAV = [
  { id: 'overview', l: 'Overview',  ic: 'home'     },
  { id: 'scans',    l: 'Scans',      ic: 'file'     },
  { id: 'progress', l: 'Progress',  ic: 'trend'    },
  { id: 'settings', l: 'Settings',  ic: 'settings' },
];

const KPIS = [
  { label: 'Latest Score', val: '46%', sub: '+17 from first scan', ic: 'chart' },
  { label: 'Total Scans',  val: '4',   sub: 'Over 2 weeks',        ic: 'file'  },
  { label: 'Issues Fixed', val: '3',   sub: 'Keep going',          ic: 'check' },
  { label: 'Target Score', val: '80%', sub: '34 pts to go',        ic: 'star'  },
];

const SCANS = [
  { name: 'senior_dev_v3.pdf',  score: 46, date: 'Today',       risk: 'High Risk',   rc: 'red'   },
  { name: 'senior_dev_v2.pdf',  score: 38, date: '3 days ago',  risk: 'High Risk',   rc: 'red'   },
  { name: 'backend_eng.pdf',    score: 61, date: '1 week ago',  risk: 'Medium Risk', rc: 'amber' },
  { name: 'initial_resume.pdf', score: 29, date: '2 weeks ago', risk: 'High Risk',   rc: 'red'   },
];

const BARS = [29, 38, 61, 46];

const Dashboard = ({ go, user, onAuth }) => {
  const [tab,    setTab]    = useState('overview');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 700);
    return () => clearTimeout(t);
  }, []);

  /* ── Not signed in ── */
  if (!user) return (
    <div style={{ minHeight: '100vh', paddingTop: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--s1)', padding: '80px 20px' }}>
      <div style={{ textAlign: 'center', maxWidth: 340 }}>
        <div style={{ width: 54, height: 54, borderRadius: 17, background: 'var(--s2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <Icon id="lock" size={22} color="var(--ts)" />
        </div>
        <h2 style={{ fontSize: 'clamp(1.4rem,3vw,1.7rem)', fontWeight: 700, letterSpacing: '-.04em', marginBottom: 12 }}>
          Sign in to continue
        </h2>
        <p style={{ color: 'var(--ts)', marginBottom: 28, fontSize: '.9rem', lineHeight: 1.65 }}>
          Track your resume score history and improvements over time.
        </p>
        <Btn v="dark" sz="lg" pill onClick={onAuth}>
          Sign in <Icon id="arrow" size={14} color="white" />
        </Btn>
      </div>
    </div>
  );

  /* ── Signed in ── */
  return (
    <div style={{ display: 'flex', minHeight: '100vh', paddingTop: 52, background: 'var(--s1)' }}>

      {/* Sidebar */}
      <aside
        className="sidebar-panel"
        style={{ width: 204, borderRight: '.5px solid var(--bl)', background: 'var(--s0)', padding: '20px 12px', display: 'flex', flexDirection: 'column', gap: 2, position: 'sticky', top: 52, height: 'calc(100vh - 52px)', overflowY: 'auto' }}
      >
        {/* User info */}
        <div style={{ padding: '4px 11px 18px', borderBottom: '.5px solid var(--bl)', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div style={{ width: 30, height: 30, borderRadius: 10, background: 'var(--near-black)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 11 }}>
              {user.name[0]}
            </div>
            <div>
              <p style={{ fontWeight: 700, fontSize: '.84rem', letterSpacing: '-.02em' }}>{user.name}</p>
              <span style={{ fontSize: 10, color: 'var(--tt)' }}>Free plan</span>
            </div>
          </div>
        </div>

        {/* Nav items */}
        {SIDE_NAV.map(n => (
          <div
            key={n.id}
            className={`slink ${tab === n.id ? 'active' : ''}`}
            onClick={() => setTab(n.id)}
          >
            <Icon id={n.ic} size={14} color={tab === n.id ? 'var(--tp)' : 'var(--tt)'} />
            {n.l}
          </div>
        ))}

        {/* New scan CTA */}
        <div style={{ marginTop: 'auto', paddingTop: 18 }}>
          <Btn v="dark" sz="sm" full pill onClick={() => go('upload')}>
            <Icon id="plus" size={13} color="white" /> New scan
          </Btn>
        </div>
      </aside>

      {/* Main content */}
      <main className="dash-main" style={{ flex: 1, padding: '28px 24px', overflowY: 'auto', minWidth: 0 }}>

        {/* Greeting */}
        <div className="ru" style={{ marginBottom: 28 }}>
          <h1 style={{ fontSize: 'clamp(1.3rem,2.5vw,1.6rem)', fontWeight: 700, letterSpacing: '-.04em', marginBottom: 4 }}>
            Good morning, {user.name.split(' ')[0]} 👋
          </h1>
          <p style={{ fontSize: '.84rem', color: 'var(--ts)' }}>Your resume performance at a glance.</p>
        </div>

        {/* KPIs */}
        <div className="dash-kpi kpi-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 11, marginBottom: 13 }}>
          {KPIS.map((k, i) => (
            <div key={i} className="ru card" style={{ padding: 18, animationDelay: `${i * .07}s` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 11 }}>
                <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.07em', textTransform: 'uppercase', color: 'var(--tt)' }}>{k.label}</span>
                <div style={{ width: 24, height: 24, borderRadius: 8, background: 'var(--s1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon id={k.ic} size={12} color="var(--tt)" />
                </div>
              </div>
              {loaded
                ? <div style={{ fontFamily: "'Instrument Sans'", fontSize: 'clamp(1.3rem,2vw,1.7rem)', fontWeight: 700, letterSpacing: '-.05em', marginBottom: 3 }}>{k.val}</div>
                : <div className="skel" style={{ height: 26, width: 60, marginBottom: 3 }} />
              }
              <p style={{ fontSize: 9, color: 'var(--tt)' }}>{k.sub}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="chart-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 11, marginBottom: 11 }}>

          {/* Bar chart */}
          <div className="ru d2 card" style={{ padding: 22 }}>
            <p className="eyebrow" style={{ marginBottom: 5 }}>Score Progress</p>
            <h3 style={{ fontSize: '.93rem', fontWeight: 700, letterSpacing: '-.03em', marginBottom: 22 }}>Last 4 scans</h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 9, height: 100 }}>
              {BARS.map((v, i) => {
                const color = v < 40 ? 'var(--red)' : v < 60 ? 'var(--amber)' : 'var(--green)';
                return (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                    <span style={{ fontFamily: "'Instrument Sans'", fontSize: 10, fontWeight: 700, color }}>{v}</span>
                    <div style={{ width: '100%', borderRadius: '5px 5px 0 0', background: color, height: loaded ? `${(v / 100) * 80}px` : '3px', transition: 'height .9s cubic-bezier(.22,1,.36,1)', transitionDelay: `${i * .08}s`, maxHeight: 80 }} />
                    <span style={{ fontSize: 9, color: 'var(--tt)', fontWeight: 600 }}>W{i + 1}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Latest scan breakdown */}
          <div className="ru d3 card" style={{ padding: 22 }}>
            <p className="eyebrow" style={{ marginBottom: 5 }}>Latest Scan</p>
            <h3 style={{ fontSize: '.93rem', fontWeight: 700, letterSpacing: '-.03em', marginBottom: 20 }}>senior_dev_v3.pdf</h3>
            {loaded ? (
              <>
                <ProgressRow label="ATS Compatibility"  value={38} delay={0}   />
                <ProgressRow label="Keyword Match"       value={52} delay={80}  />
                <ProgressRow label="Formatting"          value={61} delay={160} />
                <ProgressRow label="Impact Language"     value={34} delay={240} />
              </>
            ) : (
              [1,2,3,4].map(i => <div key={i} className="skel" style={{ height: 10, marginBottom: 16 }} />)
            )}
          </div>
        </div>

        {/* Scan history */}
        <div className="ru d4 card" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, borderBottom: '.5px solid var(--bl)' }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 5 }}>Scan History</p>
              <h3 style={{ fontSize: '.93rem', fontWeight: 700, letterSpacing: '-.03em' }}>All analyses</h3>
            </div>
            <Btn v="dark" sz="sm" pill onClick={() => go('upload')}>
              <Icon id="plus" size={12} color="white" /> Upload
            </Btn>
          </div>

          {loaded ? (
            SCANS.map((sc, i) => (
              <div
                key={i}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 20px', borderBottom: i < SCANS.length - 1 ? '.5px solid var(--bl)' : 'none', gap: 10, flexWrap: 'wrap' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 10, background: 'var(--s1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon id="file" size={14} color="var(--ts)" />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontWeight: 600, fontSize: '.84rem', letterSpacing: '-.02em', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 'clamp(100px,30vw,200px)' }}>
                      {sc.name}
                    </p>
                    <p style={{ fontSize: 10, color: 'var(--tt)' }}>{sc.date}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                  <Badge type={sc.rc}>{sc.risk}</Badge>
                  <span style={{ fontFamily: "'Instrument Sans'", fontWeight: 700, fontSize: '.98rem', letterSpacing: '-.04em', color: sc.rc === 'red' ? 'var(--red)' : sc.rc === 'amber' ? 'var(--amber)' : 'var(--green)' }}>
                    {sc.score}%
                  </span>
                  <button
                    onClick={() => go('results')}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--tt)', display: 'flex', padding: 4, borderRadius: 7, transition: 'color .15s' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--tp)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--tt)'}
                  >
                    <Icon id="chevron" size={15} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            [1,2,3].map(i => (
              <div key={i} style={{ display: 'flex', gap: 11, padding: '13px 20px', borderBottom: '.5px solid var(--bl)', alignItems: 'center' }}>
                <div className="skel" style={{ width: 32, height: 32, borderRadius: 10, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div className="skel" style={{ height: 10, width: '52%', marginBottom: 7 }} />
                  <div className="skel" style={{ height: 8,  width: '24%' }} />
                </div>
                <div className="skel" style={{ height: 20, width: 72, borderRadius: 100 }} />
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
