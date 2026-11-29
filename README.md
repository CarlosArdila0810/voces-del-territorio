# VOCES DEL TERRITORIO | GÉNEROS PERIODÍSTICOS UNAD

Portal académico de periodismo digital diseñado y desarrollado para el curso **Géneros Periodísticos (Código 401110)** del programa de **Comunicación Social** — Escuela de Ciencias Sociales, Artes y Humanidades (ECSAH), **Universidad Nacional Abierta y a Distancia (UNAD)**.

El sitio está organizado por integrantes y por las cinco fases académicas del curso (**Ética y Periodismo, Noticia, Reportaje, Crónica y Editorial**), con arquitectura 100% estática (HTML5 semántico, CSS3 moderno y JavaScript modular), sin backend ni dependencias de pago, totalmente compatible con **GitHub Pages** y preparado para integrarse en **Google Sites** mediante `iframe`.

---

## 1. Estructura del proyecto

```text
├── index.html                                          # Portada, directorio de autores, destacados y buscador/filtros
├── GOOGLE-SITES-INTEGRATION.html                       # Guía y código iframe listo para Google Sites
├── README.md                                           # Documentación del proyecto
├── .gitignore                                          # Excluye referencias/, *.pdf, *.docx y archivos privados
├── assets/
│   └── img/                                            # Recursos gráficos optimizados (1280px, carga rápida) y favicon.svg
├── css/
│   ├── tokens.css                                      # Paleta editorial, tipografía y variables CSS
│   ├── base.css                                        # Reset semántico, prosa periodística, accesibilidad
│   ├── layout.css                                      # Encabezado, menú móvil, migas de pan, pie de página y modo embed
│   └── components.css                                  # Tarjetas, buscador, filtros, acordeones, gráficos y embeds
├── js/
│   ├── data/portal-data.js                             # Única fuente centralizada de autores, fases, publicaciones y datos
│   ├── utils/helpers.js                                # Rutas relativas seguras, normalización de búsqueda y modo iframe
│   ├── components/shell.js                             # Encabezado, menú móvil, pie de página y barra de progreso compartidos
│   ├── components/charts.js                            # Visualizaciones interactivas (Fase 2 análisis 10 medios y Fase 3 sondeo 51 respuestas)
│   └── pages/
│       ├── home.js                                     # Controlador de la portada (directorio, destacados, búsqueda y filtros)
│       ├── author.js                                   # Controlador dinámico de perfiles individuales
│       └── publication.js                              # Controlador de páginas de publicación (TOC, hipertextualidad, paginación)
├── autores/
│   └── yorly-calderon.html                             # Perfil individual de Yorly Darley Calderón Torres
├── publicaciones/
│   └── yorly-calderon/
│       ├── fase-1-etica-y-periodismo.html              # Fase 1: Ética y Periodismo
│       ├── fase-2-noticia.html                         # Fase 2: Noticia (+ YouTube + análisis cuantitativo)
│       ├── fase-3-reportaje.html                       # Fase 3: Reportaje (+ Spotify + sondeo interactivo)
│       ├── fase-4-cronica.html                         # Fase 4: Crónica (+ YouTube + guion técnico)
│       └── fase-5-editorial.html                       # Fase 5: Editorial (estructura lista, pendiente de aprobación)
└── referencias/                                        # EXCLUSIVAMENTE LOCAL (excluida en .gitignore, NO pública)
```

> **Seguridad y privacidad:** La carpeta `referencias/` y todos los archivos `.pdf` / `.docx` están excluidos en `.gitignore` para evitar la publicación accidental de documentos originales de trabajo o datos no necesarios.

---

## 2. Cómo ejecutar el proyecto localmente

### Opción A — Servidor local con Python (recomendada para probar embeds de YouTube/Spotify)

1. Abra una terminal (PowerShell o CMD) en la carpeta raíz del proyecto.
2. Ejecute:
   ```bash
   python -m http.server 8080
   ```
3. Abra en su navegador: `http://localhost:8080`

### Opción B — Extensión Live Server en Visual Studio Code

1. Abra la carpeta del proyecto en VS Code.
2. Haga clic derecho sobre `index.html` y elija **Open with Live Server**.

### Opción C — Apertura directa

También puede abrir `index.html` directamente con doble clic en el navegador (el JavaScript modular está diseñado sin dependencias de servidor para evitar bloqueos CORS en archivos locales; no obstante, algunos reproductores externos de YouTube/Spotify funcionan mejor sobre `http://localhost`).

---

## 3. Cómo incorporar nuevos estudiantes (escalabilidad)

El sitio no requiere reconstruir plantillas ni duplicar encabezados o pies de página. Para añadir un nuevo compañero del grupo:

1. **Registrar el autor en `js/data/portal-data.js`:**
   Agregue un objeto al arreglo `PORTAL_DATA.authors`:
   ```js
   {
     id: 'nombre-apellido',
     name: 'Nombre Completo del Estudiante',
     shortName: 'Nombre Apellido',
     initials: 'NA',
     photo: null, // o 'assets/img/autor-nombre.jpg' si tiene foto autorizada
     role: 'Estudiante de Comunicación Social · UNAD',
     territory: 'Municipio, Departamento',
     courseGroup: '401110A_2204',
     profileUrl: 'autores/nombre-apellido.html',
     bio: 'Breve presentación académica y temática.',
     focusTopics: ['Tema 1', 'Tema 2']
   }
   ```
2. **Registrar sus 5 publicaciones en `PORTAL_DATA.publications`** dentro de `js/data/portal-data.js` (siguiendo el mismo esquema de `yorly-fase-1` a `yorly-fase-5`).
3. **Crear su página de perfil:** duplique `autores/yorly-calderon.html` como `autores/nombre-apellido.html` y cambie únicamente el atributo `data-author-id="nombre-apellido"` y el `<title>`. Todo el perfil (banner, índice, cinco fases, multimedia y bibliografía) se generará automáticamente.
4. **Crear sus páginas de fase:** cree la carpeta `publicaciones/nombre-apellido/` con las cinco páginas HTML (ajustando `data-publication-id` en el `<body>` y el contenido de cada publicación).

### Cómo publicar el Editorial de Fase 5 cuando esté aprobado

1. Edite `publicaciones/yorly-calderon/fase-5-editorial.html` reemplazando los bloques de estructura pendiente por el título, introducción, argumentación, postura crítica, propuestas y conclusión definitivos aprobados por el autor.
2. En `js/data/portal-data.js`, actualice el registro `yorly-fase-5`: cambie `status: 'published'`, `statusLabel: 'Publicado'`, `featured: true`, así como su `title`, `subtitle` y `excerpt`.

---

## 4. Cómo publicar gratuitamente en GitHub Pages

1. **Verifique que `.gitignore` esté activo** para no subir la carpeta `referencias/` ni archivos `.pdf` / `.docx`.
2. Cree un repositorio público gratuito en [GitHub](https://github.com) (por ejemplo: `voces-del-territorio`).
3. Inicialice Git en esta carpeta y compruebe qué archivos serán incluidos:
   ```bash
   git init
   git status
   ```
   *(Confirme que `referencias/` y los archivos `.pdf` NO aparezcan en `git status`.)*
4. Realice el primer commit y suba al repositorio remoto:
   ```bash
   git add .
   git commit -m "Publicación inicial portal Voces del Territorio UNAD"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/voces-del-territorio.git
   git push -u origin main
   ```
5. En GitHub, ingrese a **Settings → Pages**:
   - En **Source**, seleccione **Deploy from a branch**.
   - En **Branch**, elija `main` y carpeta `/ (root)`, y haga clic en **Save**.
6. En 1 a 2 minutos su portal quedará en línea en:
   `https://TU-USUARIO.github.io/voces-del-territorio/`

---

## 5. Integración en Google Sites (modalidad iframe)

Consulte la página dedicada **[GOOGLE-SITES-INTEGRATION.html](GOOGLE-SITES-INTEGRATION.html)** (puede abrirla directamente en su navegador). Incluye:

- Código `<iframe>` listo para copiar y pegar en **Google Sites → Insertar → Incorporar código**.
- Uso del parámetro `?embed=1`, que adapta el encabezado y conserva navegación, filtros, gráficos y reproductores intactos dentro del marco.
- Tabla de anchos y alturas recomendados (portada, perfil o fase individual).
- Lista de verificación para comprobar la vista en **Teléfono, Tablet y Escritorio** desde Google Sites.

---

## 6. Observaciones editoriales señaladas para revisión (sin alterar investigaciones originales)

Durante la lectura técnica de los documentos base se detectaron detalles menores que se dejaron documentados en los desplegables de revisión de cada fase para validación del autor:

- **Fase 1:** Los tres artículos comparados corresponden a hitos procesales de fechas distintas (julio 2018 y febrero 2019); además se detectaron dos erratas menores en el PDF original («codas» por «cosas» en p. 4 y «centrada» en p. 5) y la etiqueta repetida «Paso 2».
- **Fase 2:** La portada del PDF registra el código `401011` en lugar de `401110`; en Tabla 1 (p. 3) dos medios aparecen con año `2026` frente a `2024` en la tabla de fuentes (p. 8); la gráfica de torta original (p. 11) incluía la fila «Total (N)» como porción del 50%, lo cual se corrigió en los gráficos web usando las frecuencias exactas de la Tabla 3 (50%, 30% y 20%). Asimismo, en los testimonios comunitarios se aplicó minimización de datos personales para publicación abierta.
- **Fase 3:** En el texto narrado del reportaje se mencionan aproximaciones («setenta por ciento» y «seis de cada diez... hasta media hora más») mientras los gráficos exactos del sondeo (51 respuestas) muestran 66,7% (Regular + Malo + Muy malo) y 62,8% con algún aumento de tiempo de viaje. También se recomienda completar la bibliografía APA con URLs y el guion técnico del podcast si se desea anexar.
- **Fase 4:** El campo «Duración Total» del guion quedó en blanco en el PDF (la suma de escenas da **3 min 50 s**); el enlace de Radio Nacional de Colombia venía con redirección de Google (ya limpiado en el sitio); y se consolidaron las fuentes citadas para futura formalización APA.
- **Fase 5:** Estructura de Editorial creada y marcada como **pendiente de incorporación y aprobación**, sin contenido inventado.
