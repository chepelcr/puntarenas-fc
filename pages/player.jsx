/* Player detail */
function PlayerApp() {
  const { t } = useApp();
  const D = window.PFC_DATA;
  const params = new URLSearchParams(location.search);
  const id = params.get('id') || 'p-09';
  const p = D.squad.find(x => x.id === id) || D.squad[0];

  return (
    <Page active="squad">
      <section className="player-hero">
        <div className="player-hero__num num">{p.no}</div>
        <div className="container-wide">
          <div className="player-hero__text">
            <a href="squad.html" className="link-arrow" style={{color:'rgba(255,255,255,.8)'}}>
              ← {t.nav?.squad}
            </a>
            <div style={{display:'flex', alignItems:'center', gap:12, marginTop:18}}>
              <span className="pill pill-accent">{t.positions?.[p.pos]}</span>
              {p.captain && <span className="pill pill-outline" style={{color:'#fff', borderColor:'rgba(255,255,255,.35)'}}>{t.labels?.captain}</span>}
              <span className="pill pill-outline" style={{color:'#fff', borderColor:'rgba(255,255,255,.35)'}}>{p.country}</span>
            </div>
            <h1 className="player-hero__name" style={{marginTop:12}}>{p.name}</h1>
            <div className="player-hero__sub">
              <span>Dorsal · #{p.no}</span>
              <span>Edad · {p.age}</span>
              <span>Nacionalidad · {p.country}</span>
            </div>
          </div>
          <div className="player-stats-grid">
            <div className="player-stat"><div className="l">{t.labels?.apps}</div><div className="v num">{p.apps}</div></div>
            <div className="player-stat"><div className="l">{t.labels?.goals}</div><div className="v num">{p.goals}</div></div>
            <div className="player-stat"><div className="l">{t.labels?.assists}</div><div className="v num">{p.assists}</div></div>
            <div className="player-stat"><div className="l">Minutos</div><div className="v num">{p.apps * 78}</div></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div className="player-hero-grid-inner">
            <div>
              <h2 className="display-sm" style={{marginBottom:16}}>Biografía</h2>
              <p style={{color:'var(--ink-dim)', fontSize:16, lineHeight:1.7, maxWidth:640}}>
                {p.name} defiende la camiseta de Puntarenas FC desde su incorporación al primer equipo.
                Con {p.age} años y {p.apps} partidos disputados en la Clausura 2026, se ha ganado un
                lugar clave en el sistema del profesor Quesada. {p.goals > 0 && `Sus ${p.goals} goles y ${p.assists} asistencias son testimonio de su aporte ofensivo para los Tiburones del Puerto.`}
              </p>
              <h2 className="display-sm" style={{margin:'32px 0 16px'}}>Rendimiento reciente</h2>
              <div className="card" style={{padding:22}}>
                <div style={{display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap:14}}>
                  {['J16','J15','J14','J13','J12'].map((j, i) => {
                    const rating = [7.4, 8.1, 6.8, 6.2, 7.0][i];
                    return (
                      <div key={j} style={{textAlign:'center'}}>
                        <div className="eyebrow">{j}</div>
                        <div className="num" style={{
                          fontFamily:'var(--font-display)',
                          fontSize:32,
                          color: rating >= 7.5 ? 'var(--accent)' : 'var(--ink)',
                          marginTop:4
                        }}>{rating}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <aside>
              <div className="card" style={{padding:22}}>
                <div className="eyebrow">Ficha técnica</div>
                <dl style={{marginTop:14, display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px 16px', fontSize:14}}>
                  <dt style={{color:'var(--ink-mute)'}}>Posición</dt><dd style={{margin:0, fontWeight:600}}>{t.positions?.[p.pos]}</dd>
                  <dt style={{color:'var(--ink-mute)'}}>Dorsal</dt><dd style={{margin:0, fontWeight:600}}>#{p.no}</dd>
                  <dt style={{color:'var(--ink-mute)'}}>Edad</dt><dd style={{margin:0, fontWeight:600}}>{p.age}</dd>
                  <dt style={{color:'var(--ink-mute)'}}>País</dt><dd style={{margin:0, fontWeight:600}}>{p.country}</dd>
                  <dt style={{color:'var(--ink-mute)'}}>Pie hábil</dt><dd style={{margin:0, fontWeight:600}}>{p.no % 2 ? 'Derecho' : 'Izquierdo'}</dd>
                  <dt style={{color:'var(--ink-mute)'}}>Altura</dt><dd style={{margin:0, fontWeight:600}}>{1.68 + (p.no % 20) * 0.01}m</dd>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AppProvider><PlayerApp/></AppProvider>);
