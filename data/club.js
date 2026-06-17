// ============================================================
// Puntarenas FC — Mock data layer
// In the real build this is what the Admin panel writes to.
// ============================================================

window.PFC_DATA = {
  club: {
    name: "Puntarenas Fútbol Club",
    short: "Puntarenas FC",
    nickname: "Los Tiburones del Puerto",
    founded: 2004,
    stadium: "Estadio Lito Pérez",
    city: "Puntarenas, Costa Rica",
    capacity: 4105,
    colors: ["Naranja", "Negro", "Blanco"],
    motto: "Del Puerto al Mundo",
  },

  nextMatch: {
    id: "m-2026-05-02",
    competition: "Liga Promerica · Clausura 2026 · Jornada 17",
    date: "2026-05-02T19:00:00-06:00",
    venue: "Estadio Lito Pérez",
    city: "Puntarenas",
    home: { code: "PFC", name: "Puntarenas FC", tri: "#F37021" },
    away: { code: "SAP", name: "Deportivo Saprissa", tri: "#7A1C2F" },
    broadcast: ["FUTV", "TD+"],
    ticketsUrl: "#tickets",
  },

  latestResults: [
    { date: "2026-04-19", comp: "Clausura · J16", home: "Herediano", hs: 1, away: "Puntarenas FC", as: 2, result: "W" },
    { date: "2026-04-12", comp: "Clausura · J15", home: "Puntarenas FC", hs: 3, away: "Pérez Zeledón", as: 0, result: "W" },
    { date: "2026-04-05", comp: "Clausura · J14", home: "Alajuelense", hs: 2, away: "Puntarenas FC", as: 2, result: "D" },
    { date: "2026-03-29", comp: "Clausura · J13", home: "Puntarenas FC", hs: 0, away: "Cartaginés", as: 1, result: "L" },
  ],

  fixtures: [
    { date: "2026-05-02", time: "19:00", comp: "Clausura · J17", home: "Puntarenas FC", away: "Saprissa", venue: "Lito Pérez" },
    { date: "2026-05-09", time: "15:00", comp: "Clausura · J18", home: "Guanacasteca", away: "Puntarenas FC", venue: "Chorotega" },
    { date: "2026-05-16", time: "20:00", comp: "Clausura · J19", home: "Puntarenas FC", away: "Liberia", venue: "Lito Pérez" },
    { date: "2026-05-23", time: "17:00", comp: "Clausura · J20", home: "San Carlos", away: "Puntarenas FC", venue: "Carlos Ugalde" },
    { date: "2026-05-30", time: "19:00", comp: "Clausura · J21", home: "Puntarenas FC", away: "Sporting FC", venue: "Lito Pérez" },
    { date: "2026-06-06", time: "15:00", comp: "Clausura · J22", home: "Santos de Guápiles", away: "Puntarenas FC", venue: "Ebal Rodríguez" },
  ],

  standings: [
    { pos: 1, team: "Alajuelense",    P: 16, W: 11, D: 3, L: 2, GF: 32, GA: 14, Pts: 36, form: ["W","W","W","D","W"] },
    { pos: 2, team: "Saprissa",       P: 16, W: 10, D: 4, L: 2, GF: 28, GA: 12, Pts: 34, form: ["W","W","D","W","W"] },
    { pos: 3, team: "Herediano",      P: 16, W: 9,  D: 3, L: 4, GF: 26, GA: 18, Pts: 30, form: ["L","W","W","D","W"] },
    { pos: 4, team: "Puntarenas FC",  P: 16, W: 8,  D: 4, L: 4, GF: 24, GA: 17, Pts: 28, form: ["W","W","D","L","W"] },
    { pos: 5, team: "Cartaginés",     P: 16, W: 7,  D: 5, L: 4, GF: 20, GA: 16, Pts: 26, form: ["D","W","W","W","L"] },
    { pos: 6, team: "Pérez Zeledón",  P: 16, W: 6,  D: 4, L: 6, GF: 19, GA: 22, Pts: 22, form: ["L","L","D","W","L"] },
    { pos: 7, team: "Liberia",        P: 16, W: 5,  D: 5, L: 6, GF: 18, GA: 21, Pts: 20, form: ["D","L","W","D","L"] },
    { pos: 8, team: "Sporting FC",    P: 16, W: 5,  D: 4, L: 7, GF: 17, GA: 22, Pts: 19, form: ["L","W","D","L","L"] },
    { pos: 9, team: "San Carlos",     P: 16, W: 4,  D: 5, L: 7, GF: 16, GA: 21, Pts: 17, form: ["L","D","L","W","D"] },
    { pos: 10,team: "Santos de Guápiles", P: 16, W: 4, D: 3, L: 9, GF: 14, GA: 25, Pts: 15, form: ["L","L","W","L","D"] },
    { pos: 11,team: "Guanacasteca",   P: 16, W: 3,  D: 4, L: 9, GF: 12, GA: 24, Pts: 13, form: ["D","L","L","L","W"] },
    { pos: 12,team: "Guadalupe FC",   P: 16, W: 2,  D: 3, L: 11, GF: 11, GA: 30, Pts: 9, form: ["L","L","L","D","L"] },
  ],

  // Plantilla real 2025/26 (fuente: Transfermarkt). Las estadísticas
  // (PJ/goles/asist.) son ilustrativas para el prototipo.
  squad: [
    // Porteros
    { id: "p-01", no: 1,  name: "Adonis Pineda",      pos: "POR", country: "NCA", age: 29, apps: 14, goals: 0, assists: 0, captain: false },
    { id: "p-33", no: 33, name: "Guillermo Barrera",  pos: "POR", country: "CRC", age: 26, apps: 8,  goals: 0, assists: 0, captain: false },
    // Defensas
    { id: "p-04", no: 4,  name: "Wesly Decas",        pos: "DEF", country: "HON", age: 26, apps: 15, goals: 1, assists: 1, captain: false },
    { id: "p-15", no: 15, name: "Hiram Muñoz",        pos: "DEF", country: "MEX", age: 31, apps: 13, goals: 2, assists: 0, captain: false },
    { id: "p-05", no: 5,  name: "Farbod Samadian",    pos: "DEF", country: "CRC", age: 21, apps: 9,  goals: 0, assists: 0, captain: false },
    { id: "p-06", no: 6,  name: "Kenner Gutiérrez",   pos: "DEF", country: "CRC", age: 37, apps: 16, goals: 1, assists: 0, captain: true  },
    { id: "p-98", no: 98, name: "Ignacio Gómez",      pos: "DEF", country: "CRC", age: 27, apps: 12, goals: 0, assists: 2, captain: false },
    { id: "p-12", no: 12, name: "Krisler Villalobos", pos: "DEF", country: "CRC", age: 30, apps: 14, goals: 0, assists: 1, captain: false },
    { id: "p-25", no: 25, name: "Kliver Gómez",       pos: "DEF", country: "CRC", age: 26, apps: 16, goals: 4, assists: 1, captain: false },
    { id: "p-41", no: 41, name: "Derek Cordero",      pos: "DEF", country: "CRC", age: 20, apps: 10, goals: 0, assists: 1, captain: false },
    // Mediocampistas
    { id: "p-14", no: 14, name: "Amferny Sinclair",   pos: "MED", country: "CRC", age: 26, apps: 15, goals: 1, assists: 2, captain: false },
    { id: "p-26", no: 26, name: "Andrey Mora",        pos: "MED", country: "CRC", age: 29, apps: 13, goals: 0, assists: 1, captain: false },
    { id: "p-60", no: 60, name: "José Leiva",         pos: "MED", country: "CRC", age: 33, apps: 11, goals: 1, assists: 1, captain: false },
    { id: "p-20", no: 20, name: "Berny Segura",       pos: "MED", country: "CRC", age: 22, apps: 14, goals: 3, assists: 4, captain: false },
    { id: "p-30", no: 30, name: "Ulises Segura",      pos: "MED", country: "CRC", age: 32, apps: 12, goals: 2, assists: 3, captain: false },
    { id: "p-07", no: 7,  name: "Jaret Hernández",    pos: "MED", country: "CRC", age: 21, apps: 9,  goals: 1, assists: 2, captain: false },
    { id: "p-19", no: 19, name: "Wílber Rentería",    pos: "MED", country: "COL", age: 34, apps: 15, goals: 3, assists: 2, captain: false },
    // Delanteros
    { id: "p-22", no: 22, name: "Daniel Colindres",   pos: "DEL", country: "CRC", age: 41, apps: 14, goals: 3, assists: 5, captain: false },
    { id: "p-36", no: 36, name: "Chris Villalobos",   pos: "DEL", country: "CRC", age: 20, apps: 10, goals: 2, assists: 1, captain: false },
    { id: "p-77", no: 77, name: "Pablo Álvarez",      pos: "DEL", country: "CRC", age: 19, apps: 8,  goals: 1, assists: 1, captain: false },
    { id: "p-10", no: 10, name: "Raheem Cole",        pos: "DEL", country: "CRC", age: 27, apps: 16, goals: 4, assists: 3, captain: false },
    { id: "p-11", no: 11, name: "Randy Taylor",       pos: "DEL", country: "PAN", age: 28, apps: 13, goals: 3, assists: 2, captain: false },
    { id: "p-90", no: 90, name: "José Pablo Córdoba", pos: "DEL", country: "CRC", age: 27, apps: 14, goals: 5, assists: 1, captain: false },
    { id: "p-21", no: 21, name: "Doryan Rodríguez",   pos: "DEL", country: "CRC", age: 23, apps: 15, goals: 8, assists: 2, captain: false },
    { id: "p-18", no: 18, name: "Alexis Cundumí",     pos: "DEL", country: "PAN", age: 29, apps: 13, goals: 6, assists: 1, captain: false },
    { id: "p-09", no: 9,  name: "Renzo Carballo",     pos: "DEL", country: "PAR", age: 30, apps: 12, goals: 5, assists: 2, captain: false },
    { id: "p-08", no: 8,  name: "José López",         pos: "DEL", country: "CRC", age: 20, apps: 7,  goals: 1, assists: 0, captain: false },
    { id: "p-16", no: 16, name: "Dylan Rivera",       pos: "DEL", country: "CRC", age: 20, apps: 6,  goals: 1, assists: 0, captain: false },
  ],

  staff: [
    { role: "Director Técnico",       name: "César Alpízar" },
    { role: "Asistente Técnico",      name: "Randall Porras" },
    { role: "Entrenador de Arqueros", name: "Luis Torres" },
    { role: "Preparador Físico",      name: "Rodolfo González" },
  ],

  news: [
    { id: "n-09",
      slug: "victoria-en-heredia",
      cat: "Partido",
      title: "Tiburones muerden en Heredia: 2-1 y a seguir soñando",
      excerpt: "Doblete de Doryan Rodríguez y una defensa sólida le dieron a los porteños tres puntos de oro en el Estadio Rosabal Cordero.",
      date: "2026-04-19",
      author: "Prensa PFC",
      readMin: 4,
      hue: 18 },
    { id: "n-08",
      slug: "lito-perez-remodelacion",
      cat: "Club",
      title: "Remodelación del Estadio Lito Pérez entra en su fase final",
      excerpt: "La nueva gradería sur estará lista para el Apertura 2026, con capacidad ampliada y servicios renovados.",
      date: "2026-04-16",
      author: "Comunicación PFC",
      readMin: 6,
      hue: 205 },
    { id: "n-07",
      slug: "paradela-jugador-del-mes",
      cat: "Jugadores",
      title: "Doryan Rodríguez, elegido Jugador del Mes de Marzo",
      excerpt: "El delantero fue clave con 3 goles y 2 asistencias en un mes perfecto para los del puerto.",
      date: "2026-04-10",
      author: "Prensa PFC",
      readMin: 3,
      hue: 30 },
    { id: "n-06",
      slug: "canteras-porteñas",
      cat: "Cantera",
      title: "Canteras Porteñas: cinco U-17 suben a primer equipo",
      excerpt: "El proceso formativo da frutos con cinco jóvenes convocados por el profesor Quesada para el cierre del torneo.",
      date: "2026-04-05",
      author: "Fútbol Base",
      readMin: 5,
      hue: 195 },
    { id: "n-05",
      slug: "abonos-clausura",
      cat: "Afición",
      title: "Abonos Clausura: últimos días con 20% de descuento",
      excerpt: "Hasta el próximo viernes los aficionados pueden asegurar su lugar en la Marea Naranja a precios reducidos.",
      date: "2026-04-01",
      author: "Comercial PFC",
      readMin: 2,
      hue: 14 },
    { id: "n-04",
      slug: "camiseta-2026",
      cat: "Tienda",
      title: "Presentamos la camiseta Clausura 2026",
      excerpt: "Inspirada en las olas del Golfo de Nicoya, la nueva indumentaria ya está disponible en tienda oficial.",
      date: "2026-03-28",
      author: "Marketing PFC",
      readMin: 3,
      hue: 210 },
  ],

  sponsors: [
    "Banco Nacional", "Pilsen", "Dos Pinos", "Kölbi", "Scotiabank", "Grupo Nación"
  ],

  social: {
    instagram: "@puntarenasfc",
    x: "@PuntarenasFC",
    facebook: "PuntarenasFCoficial",
    youtube: "Puntarenas FC",
    tiktok: "@puntarenasfc",
  },
};

/* i18n strings */
window.PFC_I18N = {
  es: {
    nav: { home: "Inicio", fixtures: "Partidos", standings: "Clasificación", squad: "Plantel", news: "Noticias", about: "Club", tickets: "Boletería", shop: "Tienda", admin: "Admin" },
    hero: { eyebrow: "Próximo partido", countdown: { d: "Días", h: "Hrs", m: "Min", s: "Seg" }, cta: "Comprar boletos", moreInfo: "Más información", vs: "vs" },
    sections: {
      latestResults: "Últimos resultados", viewAll: "Ver todo",
      news: "Noticias", fixtures: "Próximos partidos", standings: "Tabla de posiciones",
      squad: "Plantel", history: "Historia", sponsors: "Patrocinadores",
      stats: "Estadísticas", staff: "Cuerpo técnico", social: "Síguenos",
    },
    footer: {
      tagline: "Del Puerto al Mundo",
      club: "Club", info: "Información", follow: "Redes",
      rights: "Todos los derechos reservados.",
    },
    positions: { POR: "Portero", DEF: "Defensa", MED: "Mediocampista", DEL: "Delantero" },
    labels: {
      home: "L", away: "V", draw: "E",
      pos: "Pos", team: "Equipo", played: "PJ", won: "G", drawn: "E", lost: "P",
      gf: "GF", ga: "GC", gd: "DG", pts: "PTS", form: "Forma",
      number: "N°", name: "Nombre", position: "Pos.", age: "Edad",
      apps: "PJ", goals: "Goles", assists: "Asist.",
      captain: "Capitán",
    },
  },
  en: {
    nav: { home: "Home", fixtures: "Matches", standings: "Standings", squad: "Squad", news: "News", about: "Club", tickets: "Tickets", shop: "Shop", admin: "Admin" },
    hero: { eyebrow: "Next match", countdown: { d: "Days", h: "Hrs", m: "Min", s: "Sec" }, cta: "Buy tickets", moreInfo: "More info", vs: "vs" },
    sections: {
      latestResults: "Latest results", viewAll: "View all",
      news: "News", fixtures: "Upcoming matches", standings: "League table",
      squad: "Squad", history: "History", sponsors: "Sponsors",
      stats: "Stats", staff: "Coaching staff", social: "Follow us",
    },
    footer: {
      tagline: "From the Port to the World",
      club: "Club", info: "Info", follow: "Social",
      rights: "All rights reserved.",
    },
    positions: { POR: "Goalkeeper", DEF: "Defender", MED: "Midfielder", DEL: "Forward" },
    labels: {
      home: "H", away: "A", draw: "D",
      pos: "Pos", team: "Team", played: "P", won: "W", drawn: "D", lost: "L",
      gf: "GF", ga: "GA", gd: "GD", pts: "PTS", form: "Form",
      number: "No.", name: "Name", position: "Pos.", age: "Age",
      apps: "Apps", goals: "Goals", assists: "Assists",
      captain: "Captain",
    },
  },
};
