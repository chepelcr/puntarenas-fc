/* Squad page */
function SquadApp() {
  const { t } = useApp();
  const D = window.PFC_DATA;
  const [filter, setFilter] = useState('ALL');

  const groups = [
    { key: 'POR', label: t.positions?.POR },
    { key: 'DEF', label: t.positions?.DEF },
    { key: 'MED', label: t.positions?.MED },
    { key: 'DEL', label: t.positions?.DEL },
  ];

  return (
    <Page active="squad">
      <section className="page-header">
        <div className="container-wide">
          <span className="kicker">{t.nav?.squad}</span>
          <h1 className="display-lg">Plantel 2026</h1>
          <p style={{color:'var(--ink-dim)', maxWidth:640, marginTop:12}}>
            Conocé a los Tiburones que visten la naranja esta temporada. Primer equipo, cuerpo técnico y staff.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div className="tab-row">
            <button className={`tab-btn ${filter === 'ALL' ? 'on' : ''}`} onClick={() => setFilter('ALL')}>Todos</button>
            {groups.map(g => (
              <button key={g.key} className={`tab-btn ${filter === g.key ? 'on' : ''}`} onClick={() => setFilter(g.key)}>{g.label}</button>
            ))}
          </div>

          {(filter === 'ALL' ? groups : groups.filter(g => g.key === filter)).map(g => {
            const members = D.squad.filter(p => p.pos === g.key);
            if (!members.length) return null;
            return (
              <div key={g.key} style={{marginTop:'var(--sp-6)'}}>
                <div style={{display:'flex', alignItems:'center', gap:14, marginBottom:'var(--sp-4)'}}>
                  <h2 className="display-sm">{g.label}</h2>
                  <span className="pill">{members.length}</span>
                </div>
                <div className="player-grid">
                  {members.map(p => (
                    <a key={p.id} href={`player.html?id=${p.id}`} className="player-card">
                      <div className="player-card__bg"/>
                      {p.captain && <div className="player-card__captain">C</div>}
                      <div className="player-card__no num">{p.no}</div>
                      <div>
                        <div className="player-card__name">{p.name}</div>
                        <div className="player-card__meta">
                          <span>{t.positions?.[p.pos]}</span>
                          <span>·</span>
                          <span>{p.country}</span>
                          <span>·</span>
                          <span>{p.age} años</span>
                        </div>
                      </div>
                      <div className="player-card__stats">
                        <div><strong>{p.apps}</strong>{t.labels?.apps}</div>
                        <div><strong>{p.goals}</strong>{t.labels?.goals}</div>
                        <div><strong>{p.assists}</strong>{t.labels?.assists}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}

          <div style={{marginTop:'var(--sp-8)'}}>
            <h2 className="display-sm" style={{marginBottom:'var(--sp-4)'}}>{t.sections?.staff}</h2>
            <div className="staff-grid">
              {D.staff.map((s, i) => (
                <div key={i} className="card" style={{padding:'18px 22px'}}>
                  <div className="eyebrow">{s.role}</div>
                  <div style={{fontFamily:'var(--font-condensed)', fontWeight:600, fontSize:18, textTransform:'uppercase', marginTop:4}}>{s.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AppProvider><SquadApp/></AppProvider>);
