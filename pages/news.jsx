/* News index */
function NewsApp() {
  const { t } = useApp();
  const D = window.PFC_DATA;
  const cats = ['Todas', ...new Set(D.news.map(n => n.cat))];
  const [cat, setCat] = useState('Todas');
  const items = cat === 'Todas' ? D.news : D.news.filter(n => n.cat === cat);

  return (
    <Page active="news">
      <section className="page-header">
        <div className="container-wide">
          <span className="kicker">{t.nav?.news}</span>
          <h1 className="display-lg">Sala de prensa</h1>
          <p style={{color:'var(--ink-dim)', maxWidth:640, marginTop:12}}>
            Todo lo que pasa dentro y fuera del Lito Pérez. Noticias, partidos, cantera y más.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div className="news-filters">
            {cats.map(c => (
              <button key={c} className={`chip-btn ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <div className="news-grid">
            {items.map((n, i) => (
              <article key={n.id} className={i === 0 && cat === 'Todas' ? 'news-card news-card--feature' : 'news-card news-card--third'}>
                <a href={`article.html?id=${n.id}`}>
                  <div className="news-card__media" style={i === 0 && cat === 'Todas' ? {aspectRatio:'16 / 7'} : {}}>
                    <SharkThumb hue={n.hue}>
                      <span className="pill pill-accent">{n.cat}</span>
                    </SharkThumb>
                  </div>
                  <div className="news-card__body">
                    <div className="news-card__meta">
                      <span className="eyebrow">{new Date(n.date).toLocaleDateString('es-CR',{day:'2-digit',month:'short',year:'numeric'})}</span>
                      <span className="eyebrow">· {n.readMin} min</span>
                    </div>
                    <h3 className="news-card__title">{n.title}</h3>
                    <p className="news-card__excerpt">{n.excerpt}</p>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<AppProvider><NewsApp/></AppProvider>);
