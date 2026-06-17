/* About page */
function AboutApp() {
  const { t } = useApp();
  const D = window.PFC_DATA;

  const milestones = [
    { year: 2004, title: 'Fundación', desc: 'Nace Puntarenas FC como proyecto deportivo del puerto.' },
    { year: 2006, title: 'Ascenso a Primera', desc: 'El club logra su primer ascenso a la Primera División de Costa Rica.' },
    { year: 2011, title: 'Clásico del Pacífico', desc: 'Se consolida el clásico ante Pérez Zeledón como referencia del fútbol costero.' },
    { year: 2021, title: 'Regreso triunfal', desc: 'Los Tiburones retornan a la máxima categoría del fútbol nacional.' },
    { year: 2023, title: 'Semifinalista', desc: 'Puntarenas FC alcanza semifinales por primera vez en una década.' },
    { year: 2026, title: 'Clausura 2026', desc: 'Cuarto lugar en la tabla con plantel renovado y cantera activa.' },
  ];

  return (
    <Page active="about">
      <section className="about-hero">
        <div className="container-wide">
          <span className="kicker" style={{color:'var(--accent)'}}>El club</span>
          <h1 className="display-hero">Del Puerto<br/>al Mundo</h1>
          <p style={{color:'rgba(255,255,255,.8)', maxWidth:560, marginTop:18, fontSize:17, lineHeight:1.6}}>
            Puntarenas Fútbol Club representa la identidad, el orgullo y la pasión del puerto costarricense. Fundado en {D.club.founded}, los Tiburones han navegado ascensos, descensos y regresos sin perder su alma costera.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div className="kpi-grid-4">
            <div className="kpi"><span className="label">Año de fundación</span><div className="value num">{D.club.founded}</div></div>
            <div className="kpi"><span className="label">Estadio</span><div className="value" style={{fontSize:24}}>{D.club.stadium}</div></div>
            <div className="kpi"><span className="label">Capacidad</span><div className="value num">{D.club.capacity.toLocaleString()}</div></div>
            <div className="kpi"><span className="label">Apodo</span><div className="value" style={{fontSize:24}}>Tiburones</div></div>
          </div>
        </div>
      </section>

      <section className="section" style={{background:'var(--bg-inset)'}}>
        <div className="container-wide">
          <div className="about-split">
            <div>
              <span className="kicker">Historia</span>
              <h2 className="display-md" style={{marginTop:8}}>Hitos del<br/>Puerto</h2>
              <p style={{color:'var(--ink-dim)', marginTop:14}}>
                Dos décadas construyendo identidad, semillero y futuro. Estos son los momentos que definen al club.
              </p>
            </div>
            <div className="timeline">
              {milestones.map(m => (
                <div key={m.year} className="timeline-item">
                  <div className="timeline-year">{m.year}</div>
                  <div className="timeline-title">{m.title}</div>
                  <p style={{color:'var(--ink-dim)', marginTop:6, maxWidth:520}}>{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="stadium">
        <div className="container-wide">
          <div className="about-stadium">
            <div>
              <span className="kicker">Casa</span>
              <h2 className="display-md" style={{marginTop:8}}>{D.club.stadium}</h2>
              <p style={{color:'var(--ink-dim)', marginTop:14, maxWidth:520}}>
                Inaugurado en 1953, el Estadio Lito Pérez es el corazón del fútbol porteño. Con vista al Golfo de Nicoya y una capacidad de {D.club.capacity.toLocaleString()} aficionados, es uno de los escenarios más icónicos del fútbol costarricense.
              </p>
              <div style={{marginTop:22, display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:14}}>
                <div>
                  <div className="eyebrow">Capacidad</div>
                  <div style={{fontFamily:'var(--font-display)', fontSize:28, marginTop:4}}>{D.club.capacity.toLocaleString()}</div>
                </div>
                <div>
                  <div className="eyebrow">Inaugurado</div>
                  <div style={{fontFamily:'var(--font-display)', fontSize:28, marginTop:4}}>1953</div>
                </div>
                <div>
                  <div className="eyebrow">Dimensiones</div>
                  <div style={{fontFamily:'var(--font-display)', fontSize:28, marginTop:4}}>105×68</div>
                </div>
              </div>
            </div>
            <div style={{aspectRatio:'4/3', borderRadius:'var(--r-lg)', overflow:'hidden', position:'relative'}}>
              <SharkThumb hue={200}>
                <span className="pill pill-accent">Estadio</span>
              </SharkThumb>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AppProvider><AboutApp/></AppProvider>);
