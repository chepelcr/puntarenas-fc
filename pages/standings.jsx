/* Standings page */
function StandingsApp() {
  const { t } = useApp();
  const D = window.PFC_DATA;

  return (
    <Page active="standings">
      <section className="page-header">
        <div className="container-wide">
          <span className="kicker">{t.nav?.standings}</span>
          <h1 className="display-lg">Tabla de posiciones</h1>
          <p style={{color:'var(--ink-dim)', maxWidth:640, marginTop:12}}>
            Clasificación del Clausura 2026 · Liga Promerica · Costa Rica.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div style={{display:'grid', gridTemplateColumns:'1fr auto', gap:16, marginBottom:'var(--sp-4)', alignItems:'center'}}>
            <div style={{display:'flex', gap:16, alignItems:'center', flexWrap:'wrap'}}>
              <span className="eyebrow">Leyenda:</span>
              <span className="eyebrow" style={{display:'inline-flex', alignItems:'center', gap:6}}>
                <span style={{width:10, height:10, background:'#2D8A4E', display:'inline-block', borderRadius:2}}/> Clasificación directa
              </span>
              <span className="eyebrow" style={{display:'inline-flex', alignItems:'center', gap:6}}>
                <span style={{width:10, height:10, background:'#B23B3B', display:'inline-block', borderRadius:2}}/> Descenso
              </span>
            </div>
          </div>

          <div className="card standings-wrap" style={{overflow:'auto'}}>
            <table className="standings">
              <thead>
                <tr>
                  <th className="pos">{t.labels?.pos}</th>
                  <th className="team">{t.labels?.team}</th>
                  <th>{t.labels?.played}</th>
                  <th>{t.labels?.won}</th>
                  <th>{t.labels?.drawn}</th>
                  <th>{t.labels?.lost}</th>
                  <th>{t.labels?.gf}</th>
                  <th>{t.labels?.ga}</th>
                  <th>{t.labels?.gd}</th>
                  <th>{t.labels?.pts}</th>
                  <th style={{textAlign:'right', minWidth:140}}>{t.labels?.form}</th>
                </tr>
              </thead>
              <tbody>
                {D.standings.map((r, i) => {
                  const zone = i < 4 ? 'zone-ucl' : (i >= 10 ? 'zone-rel' : '');
                  return (
                    <tr key={r.pos} className={r.team === 'Puntarenas FC' ? 'is-us' : ''}>
                      <td className={`pos ${zone}`}>{r.pos}</td>
                      <td className="team">
                        <span style={{display:'inline-flex', alignItems:'center', gap:10}}>
                          <span style={{width:20, height:20, borderRadius:4, background: r.team === 'Puntarenas FC' ? '#F37021' : '#353B43', display:'inline-block'}}/>
                          {r.team}
                        </span>
                      </td>
                      <td>{r.P}</td><td>{r.W}</td><td>{r.D}</td><td>{r.L}</td>
                      <td>{r.GF}</td><td>{r.GA}</td>
                      <td>{r.GF - r.GA > 0 ? '+' : ''}{r.GF - r.GA}</td>
                      <td style={{color:'var(--accent)', fontWeight:700}}>{r.Pts}</td>
                      <td>
                        <div className="form-dots">
                          {r.form.map((f, j) => (
                            <span key={j} className={`form-dot chip-${f}`}>{f}</span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AppProvider><StandingsApp/></AppProvider>);
