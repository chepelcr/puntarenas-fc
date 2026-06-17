/* Article detail */
function ArticleApp() {
  const { t } = useApp();
  const D = window.PFC_DATA;
  const params = new URLSearchParams(location.search);
  const id = params.get('id') || D.news[0].id;
  const n = D.news.find(x => x.id === id) || D.news[0];
  const related = D.news.filter(x => x.id !== n.id).slice(0, 3);

  return (
    <Page active="news">
      <section className="article-hero">
        <div className="container-wide">
          <a href="news.html" className="link-arrow">← {t.nav?.news}</a>
          <div style={{marginTop:16, display:'flex', gap:10, alignItems:'center'}}>
            <span className="pill pill-accent">{n.cat}</span>
            <span className="eyebrow">{new Date(n.date).toLocaleDateString('es-CR',{day:'2-digit',month:'long',year:'numeric'})}</span>
            <span className="eyebrow">· {n.readMin} min · Por {n.author}</span>
          </div>
          <h1 className="display-lg" style={{marginTop:14, maxWidth:960}}>{n.title}</h1>
          <p style={{fontSize:18, color:'var(--ink-dim)', maxWidth:760, marginTop:14, lineHeight:1.5}}>{n.excerpt}</p>
          <div className="article-cover">
            <SharkThumb hue={n.hue}/>
          </div>
        </div>
      </section>

      <div className="article-body">
        <p>El Puerto volvió a rugir y los Tiburones dejaron claro que van por todo en esta recta final del Clausura 2026. La afición naranja y negra llenó las gradas del Lito Pérez para acompañar a los suyos en una tarde histórica.</p>
        <p>El profesor Quesada salió con su mejor once y el planteamiento rindió frutos desde los primeros minutos. La presión alta y la circulación rápida por las bandas fueron la receta para desarmar a un rival incómodo.</p>
        <blockquote>
          "Jugar en el puerto es especial. La gente, el mar, la garra... todo se siente. Esta victoria es para ellos." — J. Moya
        </blockquote>
        <h2>Un equipo de mar y tierra</h2>
        <p>Con Paradela como director de orquesta y Moya finalizando con frialdad, el plantel muestra madurez futbolística. La defensa liderada por el capitán Arboine sostuvo los momentos de presión rival con solidez.</p>
        <p>Resta una recta final exigente, con el clásico ante Saprissa como próximo desafío. Los Tiburones saben que cada punto cuenta para asegurar la clasificación directa a cuartos.</p>
        <h2>Lo que viene</h2>
        <p>El próximo sábado 2 de mayo a las 19:00, el Lito Pérez volverá a ser una fiesta. Los abonos están disponibles en taquilla y en la tienda oficial del club.</p>
      </div>

      <section className="section" style={{background:'var(--bg-inset)'}}>
        <div className="container-wide">
          <div className="section-head">
            <h2 className="display-sm">Seguí leyendo</h2>
          </div>
          <div className="news-grid">
            {related.map(r => (
              <article key={r.id} className="news-card news-card--third">
                <a href={`article.html?id=${r.id}`}>
                  <div className="news-card__media"><SharkThumb hue={r.hue}><span className="pill pill-accent">{r.cat}</span></SharkThumb></div>
                  <div className="news-card__body">
                    <h3 className="news-card__title">{r.title}</h3>
                    <p className="news-card__excerpt">{r.excerpt}</p>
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

ReactDOM.createRoot(document.getElementById('root')).render(<AppProvider><ArticleApp/></AppProvider>);
