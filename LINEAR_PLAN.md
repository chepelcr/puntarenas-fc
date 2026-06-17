# Puntarenas FC — Plan de implementación (Linear)

> Documento maestro para importar a Linear. Organizado en **Milestones → Epics → Tasks → Subtasks**, con etiquetas `[FE]` (frontend), `[BE]` (backend), `[DEV]` (devops/infra), `[DES]` (diseño), `[QA]` (calidad) y `[CONTENT]` (contenido).
>
> **Stack propuesto**
> - **FE**: React + Vite + TypeScript · CSS Modules + tokens existentes · React Router · i18next · TanStack Query
> - **BE**: Node.js + Fastify (o NestJS) + TypeScript · PostgreSQL · Prisma · Redis (cache) · S3/R2 (media) · Auth JWT + refresh
> - **Infra**: Vercel/Netlify (FE) · Railway/Fly.io (BE) · Cloudflare (CDN + DNS) · GitHub Actions (CI/CD)
>
> **Nomenclatura sugerida de Linear**
> - Proyecto: `PFC Web`
> - Teams: `Web Frontend`, `Web Backend`, `Diseño`, `QA`
> - Labels: `frontend`, `backend`, `devops`, `seo`, `i18n`, `security`, `performance`, `admin`, `public-site`

---

## 🎯 MILESTONE 0 — Kickoff & Fundaciones
**Objetivo:** Dejar listo el repositorio, infraestructura base y diseño system para empezar desarrollo productivo.
**Duración estimada:** 1–2 semanas

### EPIC 0.1 — Setup técnico del monorepo
- **Task 0.1.1 [DEV]** Crear monorepo con pnpm + Turborepo (`apps/web`, `apps/admin`, `apps/api`, `packages/ui`, `packages/types`)
  - Subtask: Configurar TypeScript strict en todos los paquetes
  - Subtask: ESLint + Prettier + Husky + lint-staged
  - Subtask: Commit convention (Conventional Commits)
- **Task 0.1.2 [DEV]** Pipeline CI/CD con GitHub Actions
  - Subtask: Job de lint + typecheck + tests en PRs
  - Subtask: Deploy automático a `dev` en merge a `develop`
  - Subtask: Deploy a `prod` en release tag
- **Task 0.1.3 [DEV]** Entornos: `local`, `staging`, `production`
  - Subtask: Variables de entorno con `.env.example`
  - Subtask: Doppler o similar para secrets
- **Task 0.1.4 [DEV]** Dominios y DNS
  - Subtask: `www.puntarenasfc.com` (público)
  - Subtask: `admin.puntarenasfc.com` (panel)
  - Subtask: `api.puntarenasfc.com` (BE)
  - Subtask: SSL + redirects

### EPIC 0.2 — Design System & UI Kit
- **Task 0.2.1 [DES][FE]** Migrar tokens del prototipo a package `@pfc/ui`
  - Subtask: Colors, spacing, typography, radii, shadows
  - Subtask: Tema light + dark
  - Subtask: Storybook para documentación visual
- **Task 0.2.2 [FE]** Componentes base (Button, Input, Select, Card, Pill, Badge, Table, Modal, Drawer, Tabs, Dropdown, Toast)
- **Task 0.2.3 [FE]** Componentes de dominio (MatchCard, PlayerCard, NewsCard, StandingsTable, Crest, Countdown, SharkThumb)
- **Task 0.2.4 [DES]** Guía de marca (uso de logo, tono, fotografía, do/don't)

### EPIC 0.3 — Base de datos & modelo
- **Task 0.3.1 [BE]** Definir schema Prisma inicial
  - Subtask: Entidades: `Club`, `Season`, `Competition`, `Match`, `Team`, `Player`, `Staff`, `StandingsRow`, `News`, `NewsCategory`, `HeroBanner`, `Sponsor`, `SocialLink`, `TicketTier`, `Product`, `ProductVariant`, `User`, `Role`, `Permission`, `AuditLog`
- **Task 0.3.2 [BE]** Migraciones + seeds iniciales (datos actuales del prototipo)
- **Task 0.3.3 [BE]** Backup automático diario (pg_dump → S3)

---

## 🏠 MILESTONE 1 — Sitio público MVP
**Objetivo:** Publicar el sitio con homepage, partidos, tabla, plantel y noticias alimentados desde API real.
**Duración estimada:** 4–5 semanas

### EPIC 1.1 — API pública de lectura
- **Task 1.1.1 [BE]** Endpoint `GET /api/v1/club` (datos institucionales)
- **Task 1.1.2 [BE]** Endpoint `GET /api/v1/next-match` (próximo partido destacado)
- **Task 1.1.3 [BE]** Endpoints de partidos
  - Subtask: `GET /api/v1/matches?season=&status=upcoming|finished`
  - Subtask: `GET /api/v1/matches/:id`
- **Task 1.1.4 [BE]** Endpoints de tabla
  - Subtask: `GET /api/v1/standings?season=`
  - Subtask: Cálculo automático desde resultados registrados
- **Task 1.1.5 [BE]** Endpoints de plantel
  - Subtask: `GET /api/v1/players?season=`
  - Subtask: `GET /api/v1/players/:id` (stats + últimos partidos)
  - Subtask: `GET /api/v1/staff`
- **Task 1.1.6 [BE]** Endpoints de noticias
  - Subtask: `GET /api/v1/news?page=&category=`
  - Subtask: `GET /api/v1/news/:slug`
  - Subtask: Related posts
- **Task 1.1.7 [BE]** Cache con Redis (TTL 60s lectura pública)
- **Task 1.1.8 [BE]** Rate limiting + CORS

### EPIC 1.2 — Homepage pública
- **Task 1.2.1 [FE]** Hero con countdown conectado a `next-match`
  - Subtask: Timezone handling (America/Costa_Rica)
  - Subtask: Estado "en vivo" durante partido
  - Subtask: Estado "finalizado" con marcador
- **Task 1.2.2 [FE]** Últimos resultados (últimos 4)
- **Task 1.2.3 [FE]** News strip (feature + side + thirds)
- **Task 1.2.4 [FE]** KPIs de temporada (Marea Naranja)
- **Task 1.2.5 [FE]** Tabla de posiciones preview (top 6)
- **Task 1.2.6 [FE]** Próximos partidos (4)
- **Task 1.2.7 [FE]** Ticker superior con scores rotativos

### EPIC 1.3 — Páginas internas
- **Task 1.3.1 [FE]** `/partidos` — fixtures & resultados con filtros por torneo/jornada
- **Task 1.3.2 [FE]** `/partidos/:id` — detalle de partido (alineaciones, goles, timeline)
- **Task 1.3.3 [FE]** `/tabla` — standings completa con zonas (clasificación/descenso)
- **Task 1.3.4 [FE]** `/plantel` — grid por posición (POR/DEF/MED/DEL) + staff
- **Task 1.3.5 [FE]** `/plantel/:id` — ficha de jugador (bio, stats, partidos recientes)
- **Task 1.3.6 [FE]** `/noticias` — index con filtros por categoría + paginación
- **Task 1.3.7 [FE]** `/noticias/:slug` — artículo con contenido rich text + related
- **Task 1.3.8 [FE]** `/club` — historia, timeline, estadio Lito Pérez

### EPIC 1.4 — Internacionalización (ES/EN)
- **Task 1.4.1 [FE]** i18next setup con namespaces por página
- **Task 1.4.2 [FE]** Switch de idioma persistido (cookie + localStorage)
- **Task 1.4.3 [BE]** Campos traducibles en News (title, excerpt, body)
- **Task 1.4.4 [CONTENT]** Traducción inicial de copys institucionales

### EPIC 1.5 — SEO & Performance
- **Task 1.5.1 [FE]** SSR o SSG (Next.js) para páginas indexables
- **Task 1.5.2 [FE]** Meta tags dinámicos + Open Graph + Twitter cards
- **Task 1.5.3 [FE]** `sitemap.xml` + `robots.txt` dinámicos
- **Task 1.5.4 [FE]** Structured data (JSON-LD `SportsTeam`, `SportsEvent`, `NewsArticle`)
- **Task 1.5.5 [FE]** Core Web Vitals > 90 en Lighthouse
  - Subtask: Image optimization (next/image o equivalente)
  - Subtask: Code splitting por ruta
  - Subtask: Preload fonts
- **Task 1.5.6 [FE]** Accesibilidad WCAG AA
  - Subtask: Navegación por teclado
  - Subtask: Contraste en modo dark
  - Subtask: Alt text en imágenes

### EPIC 1.6 — Analítica & Tracking
- **Task 1.6.1 [FE]** Google Analytics 4 / Plausible
- **Task 1.6.2 [FE]** Eventos: click en boletos, cambio de idioma, lectura de artículo
- **Task 1.6.3 [FE]** Pixel de redes (Meta) para campañas

---

## 🛠️ MILESTONE 2 — Panel de administración
**Objetivo:** Que el club gestione el 100% del contenido sin tocar código.
**Duración estimada:** 4–6 semanas

### EPIC 2.1 — Autenticación & autorización
- **Task 2.1.1 [BE]** Login con email + password (bcrypt)
- **Task 2.1.2 [BE]** JWT access (15min) + refresh (7d) con rotación
- **Task 2.1.3 [BE]** Roles: `admin`, `editor-news`, `editor-content`, `tickets`, `shop`
- **Task 2.1.4 [BE]** Permission matrix + guard middleware
- **Task 2.1.5 [BE]** Recuperación de contraseña por email
- **Task 2.1.6 [BE]** 2FA (TOTP) para rol admin
- **Task 2.1.7 [FE]** Pantalla de login branded
- **Task 2.1.8 [FE]** Guards de ruta por rol
- **Task 2.1.9 [BE]** `AuditLog` de acciones críticas

### EPIC 2.2 — Dashboard
- **Task 2.2.1 [BE]** Endpoint `GET /api/v1/admin/metrics` (visitas, ventas, próximos eventos)
- **Task 2.2.2 [FE]** Widgets: stats cards, gráfico de visitas, actividad reciente
- **Task 2.2.3 [FE]** Próximos partidos inline

### EPIC 2.3 — Gestión de noticias (CRUD)
- **Task 2.3.1 [BE]** CRUD `/api/v1/admin/news` + estados `draft|scheduled|published`
- **Task 2.3.2 [BE]** Slug automático + histórico
- **Task 2.3.3 [FE]** Listado con filtros (categoría, estado, autor)
- **Task 2.3.4 [FE]** Editor rich text (Tiptap o Lexical) con imágenes inline
- **Task 2.3.5 [FE]** Selector de portada (upload + color hue)
- **Task 2.3.6 [BE]** Upload de imágenes a S3/R2 con procesamiento (resize + webp)
- **Task 2.3.7 [FE]** Programación de publicación

### EPIC 2.4 — Hero / Portada
- **Task 2.4.1 [BE]** CRUD `HeroBanner` (tipo countdown, carrusel, custom)
- **Task 2.4.2 [FE]** Editor de hero con preview en vivo
- **Task 2.4.3 [FE]** Selector de partido destacado

### EPIC 2.5 — Partidos & Resultados
- **Task 2.5.1 [BE]** CRUD de partidos + registro de resultado + estadísticas
- **Task 2.5.2 [BE]** Goles, tarjetas, cambios (events model)
- **Task 2.5.3 [FE]** Form de partido (rival, fecha, sede, transmisión)
- **Task 2.5.4 [FE]** Panel de "ingreso de resultado" post-partido
- **Task 2.5.5 [BE]** Recalcular tabla al registrar resultado

### EPIC 2.6 — Tabla de posiciones
- **Task 2.6.1 [BE]** Auto-sync desde resultados (prioridad)
- **Task 2.6.2 [BE]** Override manual + historial
- **Task 2.6.3 [FE]** Edición inline con warning si difiere del auto-calc

### EPIC 2.7 — Plantel & Staff
- **Task 2.7.1 [BE]** CRUD `Player` + imagen + ficha técnica (altura, pie, contrato)
- **Task 2.7.2 [BE]** CRUD `Staff`
- **Task 2.7.3 [FE]** Tabla + drawer de edición
- **Task 2.7.4 [FE]** Asignar capitán
- **Task 2.7.5 [FE]** Gestión de dorsales (validación de unicidad)
- **Task 2.7.6 [BE]** Archivo histórico de jugadores (transferidos)

### EPIC 2.8 — Boletería
- **Task 2.8.1 [BE]** Modelo `TicketTier` + `TicketSale` (si aplica venta)
- **Task 2.8.2 [FE]** Gestión de sectores (nombre, precio, aforo)
- **Task 2.8.3 [FE]** Dashboard con ocupación en tiempo real
- **Task 2.8.4 [BE]** Integración con pasarela de pago (BAC, Kushki o Stripe)
- **Task 2.8.5 [FE]** Generación de boletos (QR + PDF)
- **Task 2.8.6 [BE]** Validación de QR en puerta (endpoint)

### EPIC 2.9 — Tienda / Shop
- **Task 2.9.1 [BE]** CRUD `Product`, `ProductVariant` (talla, color), `Inventory`
- **Task 2.9.2 [FE]** Grid de productos + drawer de edición
- **Task 2.9.3 [FE]** Gestión de stock + alertas de bajo inventario
- **Task 2.9.4 [BE]** Órdenes + webhook de pago
- **Task 2.9.5 [FE]** Panel de órdenes con estados

### EPIC 2.10 — Configuración del sitio
- **Task 2.10.1 [BE]** `SiteSettings` singleton (datos club, colores accent, lema)
- **Task 2.10.2 [BE]** CRUD `Sponsor` + orden
- **Task 2.10.3 [BE]** CRUD `SocialLink`
- **Task 2.10.4 [FE]** Formulario de datos generales
- **Task 2.10.5 [FE]** Gestión de patrocinadores con drag-to-reorder
- **Task 2.10.6 [FE]** Zona de peligro (reset, export JSON)

### EPIC 2.11 — Usuarios & permisos
- **Task 2.11.1 [BE]** CRUD `User` + invitación por email
- **Task 2.11.2 [FE]** Tabla de usuarios + asignación de rol
- **Task 2.11.3 [FE]** Matriz visual de roles vs permisos

---

## 🎫 MILESTONE 3 — E-commerce & Boletería en producción
**Objetivo:** Venta real de boletos y merchandising.
**Duración estimada:** 3–4 semanas

### EPIC 3.1 — Checkout público de boletos
- **Task 3.1.1 [FE]** Página `/boletos` con selector de sector + aforo
- **Task 3.1.2 [FE]** Flujo de compra (datos, pago, confirmación)
- **Task 3.1.3 [BE]** Pasarela de pago integrada (BAC/Stripe)
- **Task 3.1.4 [BE]** Email transaccional con QR
- **Task 3.1.5 [QA]** Pruebas de carga (partido pico)

### EPIC 3.2 — Tienda pública
- **Task 3.2.1 [FE]** `/tienda` grid de productos
- **Task 3.2.2 [FE]** PDP con variantes + carrito
- **Task 3.2.3 [FE]** Checkout + envío (direcciones CR)
- **Task 3.2.4 [BE]** Integración con courier (Correos CR / Liberty)

### EPIC 3.3 — Notificaciones
- **Task 3.3.1 [BE]** Emails transaccionales (Resend/Postmark)
- **Task 3.3.2 [BE]** Push notifications (web push) para goles / resultados
- **Task 3.3.3 [FE]** Suscripción a boletín

---

## 📱 MILESTONE 4 — Avanzado & diferenciales
**Objetivo:** Features que posicionen al club por encima de otros sitios de liga.
**Duración estimada:** opcional / post-launch

### EPIC 4.1 — App móvil (PWA o React Native)
- **Task 4.1.1 [FE]** PWA con offline básico
- **Task 4.1.2 [FE]** Push notifications nativas
- **Task 4.1.3 [FE]** Modo "Día de partido" (live score)

### EPIC 4.2 — Cantera / Fútbol base
- **Task 4.2.1 [BE]** Modelo `YouthTeam`, `YouthPlayer`
- **Task 4.2.2 [FE]** Página pública por categoría (U-17, U-20, etc.)

### EPIC 4.3 — Estadísticas avanzadas
- **Task 4.3.1 [BE]** Importación desde proveedor (Opta / InStat)
- **Task 4.3.2 [FE]** Heatmaps, xG, comparativas entre jugadores

### EPIC 4.4 — Área de socios / abonados
- **Task 4.4.1 [BE]** Modelo `Member` + carnet digital
- **Task 4.4.2 [FE]** Portal del socio (renovación, beneficios)

### EPIC 4.5 — Multimedia
- **Task 4.5.1 [BE]** Integración con YouTube / Vimeo
- **Task 4.5.2 [FE]** Galería de fotos por partido
- **Task 4.5.3 [FE]** Podcast / radio oficial embed

---

## 🧪 MILESTONE 5 — QA, lanzamiento & operación
**Duración estimada:** 2 semanas antes de launch + continuo

### EPIC 5.1 — Testing
- **Task 5.1.1 [QA]** Unit tests (Vitest) cobertura > 70%
- **Task 5.1.2 [QA]** E2E con Playwright (flujos críticos)
- **Task 5.1.3 [QA]** Accesibilidad axe en CI
- **Task 5.1.4 [QA]** Cross-browser (Chrome, Safari, Firefox, Edge) + iOS/Android
- **Task 5.1.5 [QA]** Load testing con k6

### EPIC 5.2 — Seguridad
- **Task 5.2.1 [BE]** OWASP Top 10 review
- **Task 5.2.2 [BE]** Helmet + CSP
- **Task 5.2.3 [BE]** Sanitización rich text (DOMPurify server side)
- **Task 5.2.4 [DEV]** Rotación de secrets + WAF Cloudflare
- **Task 5.2.5 [BE]** GDPR/LPDP CR compliance (política privacidad, cookie banner)

### EPIC 5.3 — Observabilidad
- **Task 5.3.1 [DEV]** Logs centralizados (Better Stack / Datadog)
- **Task 5.3.2 [DEV]** Error tracking (Sentry FE + BE)
- **Task 5.3.3 [DEV]** Uptime monitoring + alertas a Slack
- **Task 5.3.4 [DEV]** Dashboard de métricas clave

### EPIC 5.4 — Lanzamiento
- **Task 5.4.1 [CONTENT]** Carga de contenido real (noticias iniciales, plantel, calendario)
- **Task 5.4.2 [CONTENT]** Fotografía profesional (sesión)
- **Task 5.4.3 [DES]** Activos redes sociales (launch campaign)
- **Task 5.4.4 [DEV]** Rollout con canary + monitoreo
- **Task 5.4.5 [QA]** Smoke tests post-deploy

### EPIC 5.5 — Documentación & handoff
- **Task 5.5.1** Manual de usuario del admin (video + PDF)
- **Task 5.5.2** Capacitación al equipo de comunicación (2 sesiones)
- **Task 5.5.3** Runbook de incidentes
- **Task 5.5.4** API docs (OpenAPI/Swagger)

---

## 📋 Cheat sheet de creación en Linear

1. Crear **Projects** por Milestone (M0..M5).
2. Crear **Issues** por Epic con prefijo `EPIC:` y label `epic`.
3. Crear **Sub-issues** anidados para Tasks; si la task tiene Subtasks, usar checklists dentro del issue.
4. Asignar **Cycle** semanal/quincenal.
5. Etiquetar por stack (`frontend`, `backend`) y por dominio (`admin`, `public-site`, `commerce`).
6. Definir **Triage** para bugs post-launch.

### Labels recomendadas
`frontend` · `backend` · `devops` · `design` · `content` · `qa` · `security` · `performance` · `seo` · `i18n` · `admin` · `public-site` · `commerce` · `bug` · `enhancement` · `tech-debt`

### Estados sugeridos
`Backlog` → `Todo` → `In Progress` → `In Review` → `QA` → `Done` · más `Blocked` y `Cancelled`

### Definición de Done
- [ ] Código mergeado a `develop`
- [ ] Tests pasando en CI
- [ ] Review aprobada por al menos 1 dev
- [ ] QA visto en staging
- [ ] Documentación actualizada (si aplica)
- [ ] Deploy a producción verificado
