# VORTEX PRESS — Global News Desk

Portal informativo y agregador de noticias en tiempo real desarrollado como proyecto de Inteligencia Artificial y Desarrollo Full Stack en la **Universidad Dominicana O&M**.

- **Demo en producción (Vercel):** https://vortex-press-news.vercel.app
- **Repositorio oficial:** https://github.com/danielseverinocabrera16-maker/vortex-press-news

---

## Autoría del Proyecto

- **Autor:** Angel Daniel Severino Cabrera
- **Matrícula:** 24-SISN-8-037
- **Carrera:** Ingeniería en Sistemas — Universidad Dominicana O&M
- **Contacto:** danielseverinocabrera16@gmail.com
- **GitHub:** [@danielseverinocabrera16-maker](https://github.com/danielseverinocabrera16-maker)

---

## Objetivos del Proyecto

1. **Consumo seguro de APIs externas:** Proteger la llave de acceso `NEWSDATA_API_KEY` mediante un proxy backend en Node.js/Express (entorno local) y funciones Serverless (Vercel), evitando exponer credenciales en el navegador.
2. **Optimización de peticiones y caché inteligente:** Implementar paginación acumulativa de 16 tarjetas por página con caché en memoria y `sessionStorage` (TTL de 15 minutos) para reducir latencia y ahorrar créditos de consulta.
3. **Accesibilidad e internacionalización:** Ofrecer cambio dinámico de idioma en la interfaz (`ES`, `EN`, `FR`), lectura completa de artículos, vista web integrada y narración por voz mediante **Web Speech API (TTS)**.

---

## Características Principales

- **Feed editorial dinámico:** Filtrado por categorías (*Principales, Negocios, Tecnología, Ciencia, Salud, Deportes, Entretenimiento, Mundo*), país, idioma de la noticia, filtro *Con foto* y barra de búsqueda con *debounce*.
- **Caché de doble capa (TTL 15 min):** Respuestas instantáneas (`0 créditos`) al navegar entre páginas o filtros previamente consultados, más modo demostración automático (`mockData.js`) ante ausencia de clave o límites de cuota.
- **Lector completo + WebView:** Modal con extracción del contenido completo desde la fuente (`/api/article-full`), puntos clave del reporte, vista embebida (`iframe`) y botones de difusión.
- **Síntesis de voz (TTS):** Controles de reproducción, pausa, detención y ajuste de volumen adaptados al idioma activo de la interfaz.
- **Diseño responsivo Dark / Light Mode:** Interfaz moderna con cambio de tema persistente en `localStorage`.

---

## Tecnologías Utilizadas

- **Frontend:** HTML5, CSS3 (Grid, Flexbox, variables CSS), JavaScript ES6+ nativo, Web Speech API.
- **Backend / Serverless:** Node.js, Express, Vercel Serverless Functions (`/api/news.js`, `/api/article-full.js`).
- **Fuente de datos:** NewsData.io REST API.
- **Control de versiones y despliegue:** Git, GitHub y Vercel.

---

## Estructura del Proyecto

```text
vortex-press-news/
├── api/
│   ├── article-full.js      # Endpoint Serverless para extracción de artículo completo
│   └── news.js              # Proxy Serverless hacia NewsData.io
├── public/
│   ├── assets/              # Logotipo, favicon e imagen fallback SVG
│   ├── css/
│   │   └── styles.css       # Estilos globales, responsive y temas Dark/Light
│   ├── js/
│   │   ├── app.js           # Controlador principal, i18n, modal y TTS
│   │   ├── cacheManager.js  # Gestor de caché TTL y paginación de 16 tarjetas
│   │   └── mockData.js      # Datos de respaldo para modo demostración
│   └── index.html           # Estructura semántica del portal
├── .env.example             # Plantilla de variables de entorno
├── .gitignore               # Exclusión de node_modules y .env
├── package.json             # Dependencias y scripts de ejecución
├── server.js                # Servidor Express local
└── vercel.json              # Configuración de rutas para despliegue en Vercel
- **Vista principal en producción (`vortex-press-news.vercel.app`):**  
  ![VORTEX PRESS en producción](<img width="1905" height="917" alt="Captura de pantalla 2026-11-27 220010" src="https://github.com/user-attachments/assets/f07713eb-9e6b-4a24-8574-dde348250393" />
)
