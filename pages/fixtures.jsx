/* Fixtures & Results page */
function FixturesApp() {
  const { t, lang } = useApp();
  const D = window.PFC_DATA;
  const [tab, setTab] = useState('upcoming');

  const results = D.latestResults.map(r => ({
    ...r,
    date: r.date,
    competition: r.comp,
    venue: r.home.includes('Puntarenas') ? 'Estadio Lito Pérez' : 'Visitante',
  }));

  return (
    <Page active="fixtures">
      <section className="page-header">
        <div className="container-wide">
          <span className="kicker">{t.nav?.fixtures}</span>
          <h1 className="display-lg">Partidos</h1>
          <p style={{color:'var(--ink-dim)', maxWidth:640, marginTop:12}}>
            Calendario completo del Clausura 2026. Filtrá por próximos partidos o resultados recientes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div className="tab-row">
            <button className={`tab-btn ${tab === 'upcoming' ? 'on' : ''}`} onClick={() => setTab('upcoming')}>Próximos</button>
            <button className={`tab-btn ${tab === 'results' ? 'on' : ''}`} onClick={() => setTab('results')}>Resultados</button>
            <div style={{marginLeft:'auto', display:'flex', gap:8}}>
              <span className="pill pill-outline">Clausura 2026</span>
              <span className="pill pill-outline">Liga Promerica</span>
            </div>
          </div>

          <div className="results-grid" style={{marginTop:'var(--sp-5)'}}>
            {(tab === 'upcoming' ? D.fixtures : results).map((m, i) => (
              <MatchCard key={i} m={m} kind={tab === 'upcoming' ? 'fixture' : 'result'}/>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AppProvider><FixturesApp/></AppProvider>);
