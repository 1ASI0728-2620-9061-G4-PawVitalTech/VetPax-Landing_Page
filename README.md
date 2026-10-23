# VetPax — Landing Page

Proyecto estático creado a partir de los mockups de VetPax para el curso **1ASI0728 — Arquitecturas de Software Emergentes**. HTML5, CSS3 y JavaScript Vanilla, con **Vite como herramienta de desarrollo**, sin React ni otros frameworks de UI.

## Empezar en WebStorm (desde cero)

1. Instala **Node.js LTS** y **WebStorm**. Comprueba en una terminal `node -v` y `npm -v`.
2. Extrae el ZIP `vetpax-landing.zip` en una carpeta de tu equipo (por ejemplo, `Documentos/Proyectos/vetpax-landing`).
3. Abre WebStorm y ve a **File → Open**; selecciona **la carpeta `vetpax-landing`** (no un archivo individual). Confirma *Trust Project* si reconoces la carpeta.
4. Abre el terminal integrado: **View → Tool Windows → Terminal** (o el botón **Terminal**).
5. Ejecuta:
   ```bash
   npm install
   npm run dev
   ```
6. Abre en el navegador la URL que muestre la terminal, normalmente **http://127.0.0.1:5173/**.
7. Edita `index.html` y los estilos de `src/css`; guarda los cambios y verás la recarga automática del navegador.
8. Para detenerlo, usa **Ctrl+C** en el terminal.
9. Para generar la versión de producción:
   ```bash
   npm run build
   npm run preview
   ```
   Los archivos finales estarán en `dist/`.

### Si prefieres crear un proyecto vacío en WebStorm

WebStorm → **New Project** → elige **Empty Project**, nómbralo `vetpax-landing`, pega el contenido de este ZIP dentro de esa carpeta, abre el terminal y ejecuta `npm install` y `npm run dev`. No utilices el asistente de React/Vue ni crees una segunda carpeta `vetpax-landing` dentro de sí misma.

## Estructura

```text
vetpax-landing/
├── index.html                   # Página principal con las 12 secciones
├── package.json                 # Scripts de Vite
├── src/
│   ├── css/
│   │   ├── variables.css        # Colores, radios, spacing
│   │   ├── global.css           # Tipografía, reset, contenedores
│   │   ├── components.css       # Header, botones, cards, footer
│   │   ├── sections.css         # Estilos de las 12 secciones
│   │   └── responsive.css       # Breakpoints tablet y móvil
│   ├── js/
│   │   ├── main.js              # Inicio y enlaces externos
│   │   ├── navigation.js        # Menú móvil accesible
│   │   ├── i18n.js              # Cambio de idioma
│   │   └── config.js            # URLs reales, correo y video
├── public/
│   └── locales/
│       ├── en.json              # Inglés por defecto
│       └── es.json              # Español latinoamericano
├── legal/
│   ├── terms.html               # PÁGINA PROVISIONAL, sustituir
│   └── privacy.html             # PÁGINA PROVISIONAL, sustituir
├── references/
│   ├── Landing.png              # Captura larga facilitada
│   ├── original-index.html      # Exportación original: solo referencia
│   ├── original-main.css        # Exportación original: solo referencia
│   └── mockups/                 # 12 capturas de referencia del diseño
└── .gitignore
```

## Archivos y decisiones importantes

- **NO** reutilizamos el CSS exportado original como código de producción. Tiene 9401 líneas, posiciones absolutas y referencias a imágenes `../images/v1_*.png` que no venían adjuntas. La versión implementada usa HTML semántico, CSS Grid/Flexbox y SVG integrados.
- **i18n:** inglés por defecto; puedes seleccionar Español. La preferencia se guarda localmente. Para editar textos: `public/locales/en.json` y `public/locales/es.json`; conserva el mismo identificador en ambos JSON.
- **Responsive:** estilos para escritorio, tablet y móvil con breakpoints aproximados a 1110, 850 y 650 px.
- **FAQ:** el acordeón usa `<details>` y `<summary>` nativos, también funciona sin JavaScript.
- **Iconos:** SVG con símbolos incrustados para evitar dependencias de librerías y no depender de PNG faltantes.
- **Material Design:** inspiración en jerarquía visual, estados interactivos, espaciado y superficies. No se incluye una biblioteca Material de Angular porque es una Landing estática.
- **SEO:** `title`, description, keywords, author, OG title y description en `index.html`.
- **Accesibilidad:** enlaces de salto, landmarks, heading hierarchy, navegación por teclado, focus visible, botones con estados ARIA y reduced motion.

## Lo que debes configurar ANTES de presentar/publicar

1. **URLs de destino reales**: rellena `APP_URLS.owner` y `APP_URLS.clinic` en `src/js/config.js`. Por defecto los botones redirigen a las secciones internas; **esto no sustituye la redirección a la aplicación móvil/web que exige el enunciado**.
2. **Video About-the-Product**: rellena `YOUTUBE_VIDEO_ID` con el ID real de YouTube. Ahora aparece una portada ilustrativa: no es un reproductor activo.
3. **Correo público**: rellena `CONTACT_EMAIL` en `config.js`. Hasta entonces el enlace de contacto abre una redacción sin destinatario.
4. **Términos y privacidad**: reemplaza las páginas legales provisionales con los textos revisados y correspondientes al producto.
5. **Testimonios**: el mockup contiene personas/citas de ejemplo; no se ha comprobado que correspondan a entrevistados reales. Sustituye por testimonios reales con permiso, evitando presentarlos como datos verificados.
6. **Mockups de producto**: las tarjetas de paciente, recordatorios y métricas son demostraciones visuales, no están conectadas al backend. Los medicamentos, citas y mediciones mostrados son datos de ejemplo.
7. **Compatibilidad de idioma**: comprueba también el contenido de producto externo y páginas legales. Estas páginas legales están marcadas como provisionales hasta que el equipo redacte su texto definitivo.
8. **Repositorio y entrega**: súbelo a un repositorio GitHub de la organización del grupo, documenta GitFlow/commits y guarda evidencias de despliegue y validación.

## Comandos útiles

| Comando | Uso |
|---|---|
| `npm install` | Instala dependencias de desarrollo |
| `npm run dev` | Ejecuta servidor local con recarga |
| `npm run build` | Genera la versión estática en `dist/` |
| `npm run preview` | Prueba el build localmente |

Para desplegar la Landing Page, publica el contenido de **`dist/`** como sitio estático en una plataforma de hosting compatible. Antes de entregar, realiza pruebas reales de enlaces, accesibilidad y tamaños móviles.

**Nota del build:** `vite.config.js` incluye también las dos páginas `/legal/` para que se exporten dentro de `dist/legal/`.

## Pruebas y compilación

Las hojas de estilo se revisaron visualmente en vistas de 1280 px y 390 px (sin desbordamiento horizontal), se verificó la presencia de las 12 secciones y la consistencia de los identificadores de traducción. Para ejecutar la compilación final, instala las dependencias con `npm install` en un equipo con acceso a npm y usa `npm run build`.
