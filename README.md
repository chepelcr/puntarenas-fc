# Puntarenas FC — Prototipo web

Prototipo de demostración del sitio de **Puntarenas FC** ("Tiburones del Puerto"). Sitio estático multipágina servido en **GitHub Pages**.

🔗 **Live:** https://pfc.jcampos.dev/

## Entradas

La página raíz es un *hub* con tres accesos:

| Acceso | URL | Qué es |
| --- | --- | --- |
| **Hub** | `/` | Página de entrada con las tres tarjetas |
| **Demo** | `/home.html` | Sitio público: home, plantilla, partidos, posiciones, noticias |
| **Admin** | `/admin.html` | Panel de administración (datos de prueba) |
| **Presentación** | `/presentation/` | Deck: propuesta tecnológica integral del proyecto |

## Stack

- **Estático, sin build**: HTML + CSS + React 18 (bundles UMD vía CDN) transpilado en el navegador con **Babel Standalone**.
- **Datos de prueba** mockeados en `data/club.js` (`window.PFC_DATA`).
- **Diseño** con design tokens en `styles/tokens.css` + `styles/components.css`.
- La presentación (`presentation/`) es un deck autocontenido (`deck-stage.js`).

## Correr localmente

Los componentes JSX se cargan por HTTP, así que **no funciona con `file://`** — usá un servidor estático:

```bash
# Python
python -m http.server 8000
# o Node
npx serve .
```

Luego abrí http://localhost:8000/

## Estructura

```
index.html            # Hub de entrada (3 tarjetas)
home.html             # Home del sitio público (demo)
admin.html            # Panel de administración
about / squad / fixtures / standings / news / article / player .html
components/ui.jsx      # Componentes y navegación compartidos
pages/*.jsx            # Vistas por página
data/club.js           # Datos de prueba
styles/*.css           # Tokens y estilos
presentation/          # Deck de presentación
```
