/* ==========================================================================
   VOCES DEL TERRITORIO | GÉNEROS PERIODÍSTICOS UNAD
   portal-data.js — Estructura centralizada y escalable de autores, fases y publicaciones
   ========================================================================== */

(function (global) {
  'use strict';

  const PORTAL_DATA = {
    site: {
      name: 'Voces del Territorio',
      fullTitle: 'VOCES DEL TERRITORIO | GÉNEROS PERIODÍSTICOS UNAD',
      tagline: 'Portal universitario de periodismo digital, investigación y territorio',
      institution: 'Universidad Nacional Abierta y a Distancia (UNAD)',
      school: 'Escuela de Ciencias Sociales, Artes y Humanidades (ECSAH)',
      program: 'Programa de Comunicación Social',
      course: 'Curso: Géneros Periodísticos',
      courseCode: '401110',
      period: 'Periodo académico 2026',
      tutor: 'Juan Francisco García',
      territory: 'Huila · Colombia'
    },

    phases: [
      {
        number: 1,
        slug: 'etica-y-periodismo',
        label: 'Fase 1',
        genre: 'Ética y Periodismo',
        shortTitle: 'Ética y Periodismo',
        description: 'Reflexión deontológica, contrato fiduciario, posverdad y análisis comparativo de medios.'
      },
      {
        number: 2,
        slug: 'noticia',
        label: 'Fase 2',
        genre: 'Noticia',
        shortTitle: 'Noticia',
        description: 'Análisis de contenido mediático, reportería territorial, noticia escrita y formato telenoticia.'
      },
      {
        number: 3,
        slug: 'reportaje',
        label: 'Fase 3',
        genre: 'Reportaje',
        shortTitle: 'Reportaje',
        description: 'Investigación interpretativa en profundidad, contraste documental, sondeo ciudadano y audio reportaje.'
      },
      {
        number: 4,
        slug: 'cronica',
        label: 'Fase 4',
        genre: 'Crónica',
        shortTitle: 'Crónica',
        description: 'Periodismo narrativo, observación de historias territoriales, guion técnico y crónica audiovisual.'
      },
      {
        number: 5,
        slug: 'editorial',
        label: 'Fase 5',
        genre: 'Editorial',
        shortTitle: 'Editorial',
        description: 'Artículo de opinión argumentado, razonado y crítico frente a una realidad del territorio o la actualidad.'
      }
    ],

    authors: [
      {
        id: 'yorly-calderon',
        name: 'Yorly Darley Calderón Torres',
        shortName: 'Yorly Calderón',
        initials: 'YC',
        photo: null,
        role: 'Estudiante de Comunicación Social · UNAD',
        territory: 'Pitalito y Bruselas, Sur del Huila',
        courseGroup: '401110A_2204',
        profileUrl: 'autores/yorly-calderon.html',
        bio: 'Estudiante del programa de Comunicación Social en la Escuela de Ciencias Sociales, Artes y Humanidades (ECSAH) de la UNAD. Sus investigaciones periodísticas abordan la ética informativa, la seguridad y los derechos de las mujeres en Pitalito, la infraestructura vial rural del corregimiento de Bruselas y la vida cotidiana y laboral de las familias caficultoras en la vereda Bombonal.',
        focusTopics: [
          'Ética periodística y posverdad',
          'Seguridad y violencia de género en Pitalito',
          'Infraestructura vial rural en Bruselas',
          'Caficultura familiar en el sur del Huila'
        ]
      },
      {
        id: 'lorena-cristancho',
        name: 'Lorena Giomara Cristancho Sánchez',
        shortName: 'Lorena Cristancho',
        initials: 'LC',
        photo: null,
        role: 'Estudiante de Comunicación Social · UNAD',
        territory: 'Garzón, Huila',
        courseGroup: '401110A_2204',
        profileUrl: 'autores/lorena-cristancho.html',
        bio: 'Estudiante del programa de Comunicación Social en la Escuela de Ciencias Sociales, Artes y Humanidades (ECSAH) de la UNAD. Su portafolio periodístico analiza la cobertura cultural del 65.º Festival del Bambuco, el análisis de contenido sobre emergencias en Córdoba y una línea investigativa continua sobre los cambios de señalización vial, cultura ciudadana y movilidad segura en Garzón, Huila.',
        focusTopics: [
          'Ética y cobertura cultural del Festival del Bambuco',
          'Análisis de contenido (inundaciones en Córdoba)',
          'Señalización vial y movilidad urbana en Garzón',
          'Seguridad vial y responsabilidad ciudadana'
        ]
      }
    ],

    publications: [
      /* ==================== YORLY DARLEY CALDERÓN TORRES ==================== */
      {
        id: 'yorly-fase-1',
        authorId: 'yorly-calderon',
        phaseNumber: 1,
        phaseLabel: 'Fase 1',
        genre: 'Ética y Periodismo',
        status: 'published',
        statusLabel: 'Publicado',
        featured: false,
        title: 'Ética periodística, posverdad y comparación de medios: el caso judicial en Pitalito',
        shortTitle: 'Ética, posverdad y comparación de medios',
        subtitle: 'Análisis de Rodrigo-Alsina y Cerqueira (2019), desinformación electoral en Colombia y estudio comparado de tres medios sobre la captura del exalcalde Miguel Antonio Rico Rincón.',
        excerpt: 'Reflexión crítica sobre el contrato fiduciario y la ética de la responsabilidad frente a la posverdad, aplicada al análisis comparado de El Espectador, La Nación y Caracol Radio.',
        date: 'Agosto 2026',
        readingTime: '8 min de lectura',
        territory: 'Pitalito, Huila / Colombia',
        coverImage: 'assets/img/yorly-fase1-etica.jpg',
        coverAlt: 'Fotografía de archivo judicial del exalcalde de Pitalito Miguel Antonio Rico Rincón durante diligencia procesal',
        coverPosition: 'center top',
        url: 'publicaciones/yorly-calderon/fase-1-etica-y-periodismo.html',
        multimedia: [
          { type: 'tabla', label: 'Matriz comparativa de 3 medios' }
        ],
        keywords: [
          'ética', 'posverdad', 'desinformación', 'contrato fiduciario', 'Miguel Antonio Rico Rincón',
          'Luis Gerardo Ochoa', 'Pitalito', 'El Espectador', 'La Nación', 'Caracol Radio', 'Yorly'
        ],
        references: [
          {
            citation: 'Gutiérrez-Coba, L., & Rodríguez-Pérez, C. (2023). Estrategias de posverdad y desinformación en las elecciones presidenciales colombianas 2022. Revista de Comunicación, 22(2), 225–242.',
            url: 'https://doi.org/10.26441/RC22.2-2023-3270'
          },
          {
            citation: 'Rodrigo-Alsina, M., & Cerqueira, L. (2019). Periodismo, ética y posverdad. Cuadernos.info, (44), 225–239.',
            url: 'https://doi.org/10.7764/cdi.44.1418'
          },
          {
            citation: 'Alcalde de Pitalito a juicio por crimen de abogado que defendía a feligreses. (2019, 13 de febrero). El Espectador.',
            url: 'https://www.elespectador.com/judicial/alcalde-de-pitalito-a-juicio-por-crimen-de-abogado-que-defendia-a-feligreses-article-839368/'
          },
          {
            citation: 'Captura del exalcalde Miguel Antonio Rico Rincón por la muerte del abogado Luis Gerardo Ochoa. (2018, 29 de julio). Caracol Radio.',
            url: 'https://caracol.com.co/emisora/2018/07/29/neiva/1532842338_458859.html'
          },
          {
            citation: 'Ocho años de cárcel por asesinato del abogado Ochoa en Pitalito. (2018, 30 de julio). La Nación.',
            url: 'https://www.lanacion.com.co/ocho-anos-carcel-asesinato-del-abogado-ochoa-pitalito/'
          }
        ]
      },
      {
        id: 'yorly-fase-2',
        authorId: 'yorly-calderon',
        phaseNumber: 2,
        phaseLabel: 'Fase 2',
        genre: 'Noticia',
        status: 'published',
        statusLabel: 'Publicado',
        featured: false,
        title: 'Alarma por violencia contra la mujer en el sur del Huila',
        shortTitle: 'Violencia de género e inseguridad en Pitalito',
        subtitle: 'Gobernación del Huila activa Mecanismo Articulador ante presuntos feminicidios e inseguridad de género en Pitalito, acompañado de análisis cuantitativo de diez medios y telenoticia.',
        excerpt: 'Investigación periodística que combina el análisis cuantitativo de contenido de diez piezas mediáticas con entrevistas comunitarias, noticia escrita y cobertura audiovisual en YouTube.',
        date: 'Septiembre 2026',
        readingTime: '9 min de lectura · Video',
        territory: 'Pitalito, Huila',
        coverImage: 'assets/img/yorly-fase2-noticia.jpg',
        coverAlt: 'Imagen informativa de prensa regional sobre el caso de feminicidio en el municipio de Pitalito, Huila',
        coverPosition: 'center 20%',
        url: 'publicaciones/yorly-calderon/fase-2-noticia.html',
        videoUrl: 'https://youtu.be/mtuLt4MlCRU',
        videoId: 'mtuLt4MlCRU',
        multimedia: [
          { type: 'video', label: 'Telenoticia en YouTube' },
          { type: 'datos', label: 'Análisis de 10 medios' }
        ],
        keywords: [
          'noticia', 'violencia de género', 'inseguridad', 'mujeres', 'Pitalito', 'Mecanismo Articulador',
          'Gobernación del Huila', 'Blayin Guevara Sánchez', 'análisis de contenido', 'telenoticia', 'Yorly'
        ],
        references: [
          {
            citation: 'Igartua, J. J. (2006). Métodos cuantitativos de investigación en comunicación. Bosch.',
            url: 'https://www.editorialbosch.com/libro/metodos-cuantitativos-de-investigacion-en-comunicacion_1539'
          },
          {
            citation: 'Krippendorff, K. (2019). Content analysis: An introduction to its methodology (4th ed.). SAGE Publications.',
            url: 'https://us.sagepub.com/en-us/nam/content-analysis/book258450'
          },
          {
            citation: 'Neuendorf, K. A. (2017). The content analysis guidebook (2nd ed.). SAGE Publications.',
            url: 'https://us.sagepub.com/en-us/nam/the-content-analysis-guidebook/book245775'
          },
          {
            citation: 'Riffe, D., Lacy, S., & Fico, F. G. (2014). Analyzing media messages: Using quantitative content analysis in research (3rd ed.). Routledge.',
            url: 'https://www.routledge.com/Analyzing-Media-Messages-Using-Quantitative-Content-Analysis-in-Research/Riffe-Lacy-Fico/p/book/9781138925154'
          },
          {
            citation: 'Van Dijk, T. A. (1990). La noticia como discurso: Comprensión, estructura y producción de la información. Paidós Comunicación.',
            url: 'https://www.editorialpaidos.com/libro/la-noticia-como-discurso_9788449300131'
          },
          {
            citation: 'HJ Doble K Neiva. (2026, 7 de abril). Reporte sobre el caso de feminicidio e inseguridad para las mujeres en Pitalito, Huila [Archivo de prensa]. Facebook.',
            url: 'https://www.facebook.com/photo/?fbid=1559046746225730'
          }
        ]
      },
      {
        id: 'yorly-fase-3',
        authorId: 'yorly-calderon',
        phaseNumber: 3,
        phaseLabel: 'Fase 3',
        genre: 'Reportaje',
        status: 'published',
        statusLabel: 'Publicado',
        featured: true,
        title: 'Vías rurales en Bruselas: entre los contratos oficiales y el barro campesino',
        shortTitle: 'Vías rurales en Bruselas',
        subtitle: 'En el epicentro cafetero del Huila, los campesinos enfrentan caminos destapados y obras inconclusas mientras los boletines gubernamentales presentan soluciones que no resuelven el día a día.',
        excerpt: 'Reportaje interpretativo que contrasta boletines oficiales y el convenio del puente sobre el río Guachicos con un sondeo de percepción vial a 51 usuarios y un audio reportaje en Spotify.',
        date: 'Octubre 2026',
        readingTime: '10 min de lectura · Podcast',
        territory: 'Bruselas, Pitalito (Huila)',
        coverImage: 'assets/img/yorly-fase3-reportaje.jpg',
        coverAlt: 'Maquinaria amarilla trabajando sobre vía rural destapada en el corregimiento de Bruselas, Pitalito (Huila)',
        url: 'publicaciones/yorly-calderon/fase-3-reportaje.html',
        spotifyUrl: 'https://open.spotify.com/episode/2WCbNVWEWp7IwXauUmf7wA?si=Izm_AyjaRpaYObXVE5JTBg',
        spotifyEpisodeId: '2WCbNVWEWp7IwXauUmf7wA',
        multimedia: [
          { type: 'audio', label: 'Audio reportaje en Spotify' },
          { type: 'datos', label: 'Sondeo vial (51 respuestas)' }
        ],
        keywords: [
          'reportaje', 'Bruselas', 'vías rurales', 'vereda Kennedy', 'vereda Holanda', 'río Guachicos',
          'puente', 'café', 'maquinaria amarilla', 'sondeo', 'Spotify', 'Pitalito', 'Yorly'
        ],
        references: [
          {
            citation: 'El Espectador. Nueva Venecia: un pueblo anfibio de la Ciénaga Grande al que una especie invasora está a punto de arrasar [Reportaje analizado en Paso 2].',
            url: null
          },
          {
            citation: 'Central. La grabación (Episodio 2 de la serie La Ruta del Sol) [Audio reportaje analizado en Paso 2].',
            url: null
          },
          {
            citation: 'Gobernación del Huila. (2025, agosto). Convenio por 628 millones de pesos para rehabilitación y reforzamiento del puente de la vereda Holanda sobre el río Guachicos [Fuente documental citada en el reportaje].',
            url: null
          },
          {
            citation: 'Gobernación del Huila. (2026, 25 de septiembre). Reporte oficial sobre despliegue de maquinaria amarilla en vías rurales de Bruselas [Boletín citado en el reportaje].',
            url: null
          },
          {
            citation: 'Huila Hoy. (2026, mayo). Seguimiento a los reclamos comunitarios por demoras en las obras del puente de la vereda Holanda [Prensa regional citada en el reportaje].',
            url: null
          },
          {
            citation: 'Calderón Torres, Y. D. (2026). Cuestionario de Percepción Vial – Bruselas (Pitalito, Huila) [Sondeo propio, n = 51 respuestas] y Audio reportaje publicado en Spotify.',
            url: 'https://open.spotify.com/episode/2WCbNVWEWp7IwXauUmf7wA?si=Izm_AyjaRpaYObXVE5JTBg'
          }
        ]
      },
      {
        id: 'yorly-fase-4',
        authorId: 'yorly-calderon',
        phaseNumber: 4,
        phaseLabel: 'Fase 4',
        genre: 'Crónica',
        status: 'published',
        statusLabel: 'Publicado',
        featured: true,
        title: 'La cosecha tiene muchas manos: la vida de los caficultores del sur del Huila',
        shortTitle: 'La cosecha tiene muchas manos',
        subtitle: 'Un recorrido por la cotidianidad, los saberes y la dignidad de don Mauricio y doña Amanda en la finca Tres Esquinas, vereda Bombonal (Pitalito), en crónica escrita y producción audiovisual.',
        excerpt: 'Crónica periodística inmersiva desde el amanecer en la vereda Bombonal hasta el beneficiadero, articulada con cifras del sector cafetero, guion audiovisual y video documental en YouTube.',
        date: 'Noviembre 2026',
        readingTime: '9 min de lectura · Video',
        territory: 'Vereda Bombonal, Pitalito (Huila)',
        coverImage: 'assets/img/yorly-fase4-cronica.jpg',
        coverAlt: 'Cultivos de café y plátano en laderas montañosas del sur del Huila con vivienda campesina al fondo',
        url: 'publicaciones/yorly-calderon/fase-4-cronica.html',
        videoUrl: 'https://youtu.be/Rb8FQk7iG7w',
        videoId: 'Rb8FQk7iG7w',
        multimedia: [
          { type: 'video', label: 'Crónica audiovisual en YouTube' },
          { type: 'guion', label: 'Guion técnico (3 escenas)' }
        ],
        keywords: [
          'crónica', 'caficultores', 'café', 'Bombonal', 'finca Tres Esquinas', 'don Mauricio',
          'doña Amanda', 'sur del Huila', 'Pitalito', 'Acevedo', 'Federación Nacional de Cafeteros', 'Yorly'
        ],
        references: [
          {
            citation: 'Mejía, G. (2022, 8 de mayo). ¡Mi querido café! El grano de la paz para los campesinos del Catatumbo. Radio Nacional de Colombia.',
            url: 'https://radionacional.co/actualidad/campo-colombiano/cultivos-de-cafe-la-esperanza-de-los-campesinos-en-el-catatumbo'
          },
          {
            citation: 'Federación Nacional de Cafeteros de Colombia – Cenicafé. (2025). El clan del café (Serie Tips del Profesor Yarumo).',
            url: 'https://publicaciones.cenicafe.org/index.php/tip-profesoryarumo/article/view/4289'
          },
          {
            citation: 'Palau-Sampio, D. (2018). Referente teórico sobre la crónica periodística citado en el análisis de Fase 4.',
            url: null
          },
          {
            citation: 'Federación Nacional de Cafeteros de Colombia. (2025). Informe de Gestión 2025 y cifras cafeteras del sur del Huila [Fuentes citadas en la crónica].',
            url: null
          },
          {
            citation: 'Gobernación del Huila. (2026, mayo). Reporte departamental de familias caficultoras, hectáreas sembradas y empleo anual [Fuente citada en la crónica].',
            url: null
          },
          {
            citation: 'Voces por el Trabajo. (2025). Investigación periodística sobre trabajo temporal e informalidad de recolectores en el campo colombiano [Fuente citada en la crónica].',
            url: null
          }
        ]
      },
      {
        id: 'yorly-fase-5',
        authorId: 'yorly-calderon',
        phaseNumber: 5,
        phaseLabel: 'Fase 5',
        genre: 'Editorial',
        status: 'published',
        statusLabel: 'Publicado',
        featured: true,
        title: 'La paradoja del grano de oro: la deuda histórica que no cabe en una taza de café',
        shortTitle: 'La paradoja del grano de oro',
        subtitle: 'Editorial crítico sobre la brecha económica y laboral que enfrentan las familias caficultoras del sur del Huila frente a las cifras récord de exportación y el precio final en las ciudades.',
        excerpt: 'Opinión argumentada que exige políticas públicas reales: subsidio a fertilizantes, precios mínimos de sustentación justos, vías terciarias transitables y protección social para el trabajador agrario.',
        date: 'Diciembre 2026',
        readingTime: '4 min de lectura',
        territory: 'Pitalito · Vereda Bombonal, Huila',
        coverImage: 'assets/img/fase5-editorial.jpg',
        coverAlt: 'Mesa de escritura editorial con hojas de papel crema, pluma estilográfica, gafas y hojas de café en luz matutina',
        url: 'publicaciones/yorly-calderon/fase-5-editorial.html',
        multimedia: [
          { type: 'opinion', label: 'Editorial de opinión' }
        ],
        keywords: [
          'editorial', 'opinión', 'café', 'grano de oro', 'relevo generacional', 'seguridad social',
          'Bombonal', 'Tres Esquinas', 'Pitalito', 'Huila', 'Yorly'
        ],
        references: [
          {
            citation: 'Calderón Torres, Y. D. (2026). La paradoja del grano de oro: la deuda histórica que no cabe en una taza de café. Editorial para el portal Voces del Territorio – Curso Géneros Periodísticos (UNAD).',
            url: null
          },
          {
            citation: 'Universidad Nacional Abierta y a Distancia – UNAD. (2026). Guía de aprendizaje – Fase 5 – Opinión. Curso Géneros Periodísticos (Código 401110).',
            url: null
          }
        ]
      },

      /* ==================== LORENA GIOMARA CRISTANCHO SÁNCHEZ ==================== */
      {
        id: 'lorena-fase-1',
        authorId: 'lorena-cristancho',
        phaseNumber: 1,
        phaseLabel: 'Fase 1',
        genre: 'Ética y Periodismo',
        status: 'published',
        statusLabel: 'Publicado',
        featured: false,
        title: 'Ética periodística, posverdad y comparación de medios: el 65.º Festival del Bambuco 2026',
        shortTitle: 'Ética, posverdad y Festival del Bambuco',
        subtitle: 'Reflexión sobre Rodrigo-Alsina y Cerqueira (2019), desinformación electoral (Gutiérrez-Coba y Rodríguez-Pérez, 2023) y análisis comparado de Caracol Radio, Huila Hoy y Radio Nacional de Colombia.',
        excerpt: 'Estudio sobre cómo los enfoques informativos, festivos y culturales moldean la percepción pública de un mismo acontecimiento regional, subrayando la verificación responsable.',
        date: 'Agosto 2026',
        readingTime: '7 min de lectura',
        territory: 'Huila · Colombia',
        coverImage: 'assets/img/lorena-bambuco.jpg',
        coverAlt: 'Sombrero tradicional huilense, pañuelo rojo y tiple acústico sobre una banca de barro junto a vegetación tropical en luz cálida',
        url: 'publicaciones/lorena-cristancho/fase-1-etica-y-periodismo.html',
        multimedia: [
          { type: 'tabla', label: 'Matriz comparativa de 3 medios' }
        ],
        keywords: [
          'ética', 'posverdad', 'Festival del Bambuco', 'San Juan y San Pedro', 'Caracol Radio',
          'Huila Hoy', 'Radio Nacional de Colombia', 'desinformación', 'Lorena'
        ],
        references: [
          {
            citation: 'Rodrigo-Alsina, M., & Cerqueira, L. (2019). Periodismo, ética y posverdad. Cuadernos.info, (44), 225–239.',
            url: 'https://doi.org/10.7764/cdi.44.1418'
          },
          {
            citation: 'Gutiérrez-Coba, L., & Rodríguez-Pérez, C. (2023). Estrategias de posverdad y desinformación en las elecciones presidenciales colombianas 2022. Revista de Comunicación, 22(2), 225–242.',
            url: 'https://doi.org/10.26441/RC22.2-2023-3270'
          },
          {
            citation: 'Caracol Radio. (2026, 12 de junio). Inicia la edición 65 del Festival del Bambuco en San Juan y San Pedro en el Huila.',
            url: null
          },
          {
            citation: 'Huila Hoy. (2026, 13 de junio). Con majestuoso despliegue de tradición y cultura inició el 65 Festival del Bambuco.',
            url: null
          },
          {
            citation: 'Radio Nacional de Colombia. (2026, 25 de junio). Festival del Bambuco: tradición, cultura e identidad del Huila.',
            url: null
          }
        ]
      },
      {
        id: 'lorena-fase-2',
        authorId: 'lorena-cristancho',
        phaseNumber: 2,
        phaseLabel: 'Fase 2',
        genre: 'Noticia',
        status: 'published',
        statusLabel: 'Publicado',
        featured: true,
        title: 'Cambios en la señalización vial plantean nuevos retos para la movilidad en Garzón',
        shortTitle: 'Señalización vial y movilidad en Garzón',
        subtitle: 'Las modificaciones en la señalización y en el sentido de algunas calles buscan organizar la circulación vehicular en Garzón, Huila; incluye análisis de contenido sobre inundaciones en Córdoba y telenoticia en YouTube.',
        excerpt: 'Noticia territorial acompañada de entrevistas a un funcionario de tránsito y a la ciudadanía, matriz de verificación, análisis de 10 noticias sobre Córdoba y telenoticia audiovisual.',
        date: 'Septiembre 2026',
        readingTime: '9 min de lectura · Video',
        territory: 'Garzón, Huila',
        coverImage: 'assets/img/lorena-garzon-catedral.jpg',
        coverAlt: 'Catedral y parque principal del municipio de Garzón, Huila, al atardecer con guayacanes rosados en flor',
        url: 'publicaciones/lorena-cristancho/fase-2-noticia.html',
        videoUrl: 'https://www.youtube.com/watch?v=4FJIsIPT3LE',
        videoId: '4FJIsIPT3LE',
        multimedia: [
          { type: 'video', label: 'Telenoticia en YouTube' },
          { type: 'datos', label: 'Corpus 10 noticias (Córdoba)' }
        ],
        keywords: [
          'noticia', 'Garzón', 'señalización vial', 'movilidad', 'seguridad vial', 'telenoticia',
          'inundaciones en Córdoba', 'Krippendorff', 'Ministerio de Transporte', 'Lorena'
        ],
        references: [
          {
            citation: 'Krippendorff, K. (2019). Content analysis: An introduction to its methodology (4th ed.). SAGE Publications.',
            url: null
          },
          {
            citation: 'Ministerio de Transporte. (2024). Resolución 20243040045005 del 17 de septiembre de 2024 [Manual de Señalización Vial de Colombia].',
            url: null
          },
          {
            citation: 'JeaNoticias. (2026, 22 de septiembre). Garzón implementa cambios en la circulación vial en diferentes sectores.',
            url: null
          },
          {
            citation: 'La Voz de la Región. (2026, 23 de septiembre). Nuevo proceso de reordenamiento del tránsito en Garzón.',
            url: null
          }
        ]
      },
      {
        id: 'lorena-fase-3',
        authorId: 'lorena-cristancho',
        phaseNumber: 3,
        phaseLabel: 'Fase 3',
        genre: 'Reportaje',
        status: 'published',
        statusLabel: 'Publicado',
        featured: false,
        title: 'Garzón se mueve: nuevos cambios viales, nuevos retos para la ciudadanía',
        shortTitle: 'Reportaje: Garzón se mueve',
        subtitle: 'Reportaje interpretativo sobre los nuevos sentidos viales en las calles 3 a 6 y carreras 9 y 10 de Garzón, el Plan Local de Seguridad Vial, encuesta ciudadana (10 participantes) y guion de pódcast.',
        excerpt: 'Investigación que contrasta los anuncios de la Alcaldía de Garzón y las cifras de siniestralidad vial con una encuesta exploratoria ciudadana y un pódcast con guion técnico.',
        date: 'Octubre 2026',
        readingTime: '10 min de lectura · Audio/Video Canva',
        territory: 'Garzón, Huila',
        coverImage: 'assets/img/lorena-garzon-senalizacion.jpg',
        coverAlt: 'Señalización direccional de Calle 7 y Carrera 9 en el centro de Garzón, Huila, junto al parque principal',
        url: 'publicaciones/lorena-cristancho/fase-3-reportaje.html',
        externalMediaUrl: 'https://canva.link/wzq9a9gt2dh3d8s',
        externalMediaLabel: 'Audio reportaje en Canva',
        multimedia: [
          { type: 'audio', label: 'Pódcast / Canva' },
          { type: 'datos', label: 'Encuesta movilidad (10 resp.)' }
        ],
        keywords: [
          'reportaje', 'Garzón', 'cambios viales', 'Plan Local de Seguridad Vial', 'encuesta',
          'pódcast', 'La Silla Vacía', 'Daniel Coronell', 'Canva', 'Lorena'
        ],
        references: [
          {
            citation: 'Alcaldía Municipal de Garzón. (2026, 23 de septiembre). Garzón está cambiando y la movilidad también.',
            url: 'https://www.garzon-huila.gov.co/noticias/garzon-esta-cambiando-y-la-movilidad-tambien'
          },
          {
            citation: 'La Voz de la Región. (2026, 4 de junio). Garzón adoptó el nuevo Plan Local de Seguridad Vial.',
            url: 'https://lavozdelaregion.co/garzon-adopto-el-nuevo-plan-local-de-seguridad-vial/'
          },
          {
            citation: 'La Voz de la Región. (2026, 22 de septiembre). Garzón busca transformar su movilidad con nuevo plan vial.',
            url: 'https://lavozdelaregion.co/garzon-busca-transformar-su-movilidad-con-nuevo-plan-vial/'
          },
          {
            citation: 'Hernández Osorio, C., & Becerra, M. (2020, 28 de septiembre). La Silla reconstruye cómo policías mataron a los tres jóvenes de Verbenal. La Silla Vacía [Reportaje analizado].',
            url: null
          },
          {
            citation: 'Coronell, D. (2021, 22 de noviembre). Uribe, acorralado: Una investigación de Daniel Coronell. Spotify [Audio reportaje analizado].',
            url: null
          }
        ]
      },
      {
        id: 'lorena-fase-4',
        authorId: 'lorena-cristancho',
        phaseNumber: 4,
        phaseLabel: 'Fase 4',
        genre: 'Crónica',
        status: 'published',
        statusLabel: 'Publicado',
        featured: false,
        title: 'Garzón se mueve: cambios en la señalización y nuevos retos para la movilidad',
        shortTitle: 'Crónica: Garzón se mueve',
        subtitle: 'Crónica escrita y audiovisual a partir de un recorrido de observación por el centro de Garzón, entrevista del 14 de noviembre de 2026 a un funcionario de tránsito y guion en 6 escenas.',
        excerpt: 'Relato cronístico sobre la adaptación cotidiana de conductores, motociclistas y peatones en el centro de Garzón, acompañado de guion audiovisual y producción en Canva.',
        date: 'Noviembre 2026',
        readingTime: '8 min de lectura · Video Canva',
        territory: 'Centro de Garzón, Huila',
        coverImage: 'assets/img/lorena-garzon-centro-3.jpg',
        coverAlt: 'Esquina del centro de Garzón, Huila, con paso peatonal, señal de prohibido parquear y circulación cotidiana',
        url: 'publicaciones/lorena-cristancho/fase-4-cronica.html',
        externalMediaUrl: 'https://canva.link/0kcynakh86wjcl5',
        externalMediaLabel: 'Crónica audiovisual en Canva',
        multimedia: [
          { type: 'video', label: 'Crónica audiovisual (Canva)' },
          { type: 'galeria', label: 'Galería (6 fotos de campo)' }
        ],
        keywords: [
          'crónica', 'Garzón', 'señalización vial', 'seguridad vial', 'Leila Guerriero',
          'Palau-Sampio', 'Canva', 'guion audiovisual', 'Lorena'
        ],
        references: [
          {
            citation: 'Palau-Sampio, D. (2018). Las identidades de la crónica: hibridez, polisemia y ecos históricos en un género entre la literatura y el periodismo.',
            url: null
          },
          {
            citation: 'Universidad Nacional Abierta y a Distancia – UNAD. (2026). Guía de actividades y rúbrica de evaluación – Fase 4, Géneros Periodísticos.',
            url: null
          },
          {
            citation: 'Guerriero, L. El rastro en los huesos [Crónica escrita de referencia citada en la reflexión].',
            url: null
          },
          {
            citation: 'Zambrano, Á., & Torres, A. (2020). La Roja. Programa Los Informantes, Caracol Televisión [Crónica audiovisual de referencia].',
            url: null
          }
        ]
      },
      {
        id: 'lorena-fase-5',
        authorId: 'lorena-cristancho',
        phaseNumber: 5,
        phaseLabel: 'Fase 5',
        genre: 'Editorial',
        status: 'published',
        statusLabel: 'Publicado',
        featured: true,
        title: 'Garzón se mueve: cambios en la señalización y nuevos retos para la movilidad',
        shortTitle: 'Editorial: Movilidad y vida en Garzón',
        subtitle: 'Artículo de opinión que plantea la movilidad segura como responsabilidad compartida entre autoridades y ciudadanía: llegar a nuestro destino nunca debe ser más importante que proteger la vida.',
        excerpt: 'Editorial argumentado sobre por qué los cambios en la señalización vial de Garzón requieren socialización oportuna, controles, educación vial y compromiso ciudadano.',
        date: 'Diciembre 2026',
        readingTime: '4 min de lectura',
        territory: 'Garzón, Huila',
        coverImage: 'assets/img/lorena-garzon-centro-2.jpg',
        coverAlt: 'Peatón cruzando el parque principal de Garzón, Huila, frente a la catedral en el sector centro del municipio',
        url: 'publicaciones/lorena-cristancho/fase-5-editorial.html',
        multimedia: [
          { type: 'opinion', label: 'Editorial de opinión' }
        ],
        keywords: [
          'editorial', 'opinión', 'Garzón', 'movilidad', 'seguridad vial', 'señalización',
          'educación vial', 'responsabilidad compartida', 'Lorena'
        ],
        references: [
          {
            citation: 'Cristancho Sánchez, L. G. (2026). Garzón se mueve: cambios en la señalización y nuevos retos para la movilidad. Editorial – Curso Géneros Periodísticos (UNAD).',
            url: null
          },
          {
            citation: 'Universidad Nacional Abierta y a Distancia – UNAD. (2026). Guía de aprendizaje – Fase 5 – Opinión. Curso Géneros Periodísticos (Código 401110).',
            url: null
          }
        ]
      }
    ],

    /* Datos cuantitativos verificados de Yorly — Fase 2 (N = 10 medios) */
    fase2Charts: [
      {
        id: 'titular',
        title: 'Categoría: Tipo de titular',
        subtitle: 'Frecuencia absoluta y porcentaje sobre N = 10 piezas noticiosas',
        total: 10,
        items: [
          { label: 'Informativo', count: 5, pct: 50, color: '#1A3A2A' },
          { label: 'Interpretativo', count: 3, pct: 30, color: '#7D5A38' },
          { label: 'Sensacionalista', count: 2, pct: 20, color: '#A24C30' }
        ]
      },
      {
        id: 'tono',
        title: 'Categoría: Tono de la noticia',
        subtitle: 'Frecuencia absoluta y porcentaje sobre N = 10 piezas noticiosas',
        total: 10,
        items: [
          { label: 'Negativo', count: 4, pct: 40, color: '#A24C30' },
          { label: 'Neutro', count: 4, pct: 40, color: '#434A46' },
          { label: 'Positivo', count: 2, pct: 20, color: '#1A3A2A' }
        ]
      },
      {
        id: 'enfoque',
        title: 'Categoría: Enfoque del relato',
        subtitle: 'Frecuencia absoluta y porcentaje sobre N = 10 piezas noticiosas',
        total: 10,
        items: [
          { label: 'Hecho', count: 5, pct: 50, color: '#1A3A2A' },
          { label: 'Consecuencia', count: 4, pct: 40, color: '#B6833E' },
          { label: 'Conflicto', count: 1, pct: 10, color: '#A24C30' },
          { label: 'Humano / Otro', count: 0, pct: 0, color: '#9BA39E' }
        ]
      },
      {
        id: 'actor',
        title: 'Categoría: Actor principal mencionado',
        subtitle: 'Frecuencia absoluta y porcentaje sobre N = 10 piezas noticiosas',
        total: 10,
        items: [
          { label: 'Gobierno', count: 7, pct: 70, color: '#1A3A2A' },
          { label: 'Ciudadanía', count: 1, pct: 10, color: '#A24C30' },
          { label: 'Empresa', count: 1, pct: 10, color: '#7D5A38' },
          { label: 'Otro', count: 1, pct: 10, color: '#B6833E' }
        ]
      }
    ],

    /* Datos exactos de Yorly — Fase 3 Sondeo de Percepción Vial en Bruselas (n = 51 respuestas) */
    fase3Survey: {
      respondents: 51,
      questions: [
        {
          number: 1,
          question: '1. ¿En qué vereda o sector del corregimiento de Bruselas se moviliza con mayor frecuencia?',
          items: [
            { label: 'B) Vereda Holanda / Santa Inés', pct: 29.4, color: '#A24C30' },
            { label: 'C) Centro poblado de Bruselas', pct: 27.5, color: '#B6833E' },
            { label: 'D) Otra vereda rural de Bruselas', pct: 25.5, color: '#1A3A2A' },
            { label: 'A) Vereda Kennedy', pct: 17.6, color: '#7D5A38' }
          ]
        },
        {
          number: 2,
          question: '2. ¿Cuál es su relación o actividad principal respecto al uso de la vía?',
          items: [
            { label: 'A) Residente local', pct: 23.5, color: '#1A3A2A' },
            { label: 'D) Comerciante', pct: 23.5, color: '#28523D' },
            { label: 'B) Agricultor / Productor de café', pct: 19.6, color: '#A24C30' },
            { label: 'C) Transportador de carga o pasajeros', pct: 17.6, color: '#B6833E' },
            { label: 'E) Estudiante o acudiente', pct: 15.7, color: '#7D5A38' }
          ]
        },
        {
          number: 3,
          question: '3. ¿Con qué frecuencia transita por las vías rurales del sector?',
          items: [
            { label: 'C) Semanalmente', pct: 39.2, color: '#B6833E' },
            { label: 'B) Varias veces por semana', pct: 25.5, color: '#A24C30' },
            { label: 'A) Diariamente', pct: 19.6, color: '#1A3A2A' },
            { label: 'D) Ocasionalmente', pct: 15.7, color: '#7D5A38' }
          ]
        },
        {
          number: 4,
          question: '4. ¿Cómo califica el estado actual de la vía rural por la que transita habitualmente?',
          note: 'La suma de Regular (19,6%) + Malo (27,5%) + Muy malo (19,6%) alcanza el 66,7% de los consultados.',
          items: [
            { label: 'D) Malo', pct: 27.5, color: '#A24C30' },
            { label: 'E) Muy malo', pct: 19.6, color: '#7C2E18' },
            { label: 'C) Regular', pct: 19.6, color: '#B6833E' },
            { label: 'B) Bueno', pct: 19.6, color: '#28523D' },
            { label: 'A) Muy bueno', pct: 13.7, color: '#1A3A2A' }
          ]
        },
        {
          number: 5,
          question: '5. ¿En qué condición climática se presentan las mayores dificultades para el tránsito?',
          items: [
            { label: 'C) En ambas situaciones por igual', pct: 39.2, color: '#A24C30' },
            { label: 'B) Cuando llueve (barro y deslizamientos)', pct: 21.6, color: '#7D5A38' },
            { label: 'A) En días secos (polvo e irregularidades)', pct: 19.6, color: '#B6833E' },
            { label: 'D) No presenta dificultades significativas', pct: 19.6, color: '#1A3A2A' }
          ]
        },
        {
          number: 6,
          question: '6. Durante el último año, ¿ha observado trabajos de mantenimiento con maquinaria en su trayecto habitual?',
          items: [
            { label: 'A) Sí, y la vía mejoró permanentemente', pct: 35.3, color: '#1A3A2A' },
            { label: 'C) No se han realizado trabajos de mantenimiento', pct: 27.5, color: '#A24C30' },
            { label: 'D) No sabe / No ha observado', pct: 23.5, color: '#7D5A38' },
            { label: 'B) Sí, pero el arreglo duró muy poco tiempo', pct: 13.7, color: '#B6833E' }
          ]
        },
        {
          number: 7,
          question: '7. ¿Cuál es el principal problema que le genera el mal estado de la carretera?',
          items: [
            { label: 'A) Aumento en los tiempos de desplazamiento', pct: 25.5, color: '#A24C30' },
            { label: 'E) Ninguno, la vía permite transitar sin problemas', pct: 21.6, color: '#1A3A2A' },
            { label: 'B) Incremento en los costos de transporte y fletes de carga', pct: 19.6, color: '#B6833E' },
            { label: 'C) Riesgo de daños o pérdidas en el transporte de cosechas', pct: 17.6, color: '#7D5A38' },
            { label: 'D) Dificultad para acceder a servicios de salud y estudio', pct: 15.7, color: '#434A46' }
          ]
        },
        {
          number: 8,
          question: '8. En promedio, ¿cuánto calcula que aumenta su tiempo de viaje debido al deterioro de la vía?',
          note: 'El 62,8% de los encuestados reporta algún incremento en los tiempos de viaje (desde menos de 15 hasta más de 30 minutos).',
          items: [
            { label: 'A) No aumenta el tiempo', pct: 37.3, color: '#1A3A2A' },
            { label: 'B) Menos de 15 minutos', pct: 27.5, color: '#B6833E' },
            { label: 'C) Entre 15 y 30 minutos', pct: 19.6, color: '#A24C30' },
            { label: 'D) Más de 30 minutos', pct: 15.7, color: '#7C2E18' }
          ]
        },
        {
          number: 9,
          question: '9. ¿Qué obra o intervención considera prioritaria para solucionar el problema en su sector?',
          items: [
            { label: 'C) Reparación y reforzamiento del puente vehicular (Holanda/Santa Inés)', pct: 29.4, color: '#A24C30' },
            { label: 'D) Limpieza y construcción de cunetas y drenajes', pct: 23.5, color: '#1A3A2A' },
            { label: 'B) Construcción de placa huella o pavimentación', pct: 21.6, color: '#B6833E' },
            { label: 'A) Mantenimiento periódico con maquinaria', pct: 15.7, color: '#7D5A38' },
            { label: 'E) Atención de derrumbes y estabilización de taludes', pct: 9.8, color: '#434A46' }
          ]
        },
        {
          number: 10,
          question: '10. ¿Cómo evalúa la atención y respuesta de las autoridades (Alcaldía/Gobernación) frente a la infraestructura vial de Bruselas?',
          note: 'El 72,6% evalúa la respuesta como temporal (25,5%), insuficiente (27,5%) o inexistente (19,6%).',
          items: [
            { label: 'C) Insuficiente frente a las necesidades reales', pct: 27.5, color: '#A24C30' },
            { label: 'A) Satisfactoria y oportuna', pct: 27.5, color: '#1A3A2A' },
            { label: 'B) Únicamente soluciones temporales', pct: 25.5, color: '#B6833E' },
            { label: 'D) Inexistente', pct: 19.6, color: '#7C2E18' }
          ]
        }
      ]
    },

    /* Datos exactos de Lorena — Fase 3 Encuesta de movilidad y seguridad vial en Garzón (n = 10) */
    lorenaFase3Charts: [
      {
        id: 'garzon-congestion',
        title: 'Congestión frecuente',
        subtitle: 'Encuesta exploratoria en Garzón (15/10/2026 al 24/10/2026 · n = 10)',
        total: 10,
        items: [
          { label: 'Algunas veces', count: 7, pct: 70, color: '#B6833E' },
          { label: 'Sí', count: 3, pct: 30, color: '#A24C30' },
          { label: 'No', count: 0, pct: 0, color: '#1A3A2A' }
        ]
      },
      {
        id: 'garzon-senalizacion',
        title: 'Señalización clara',
        subtitle: 'Percepción sobre claridad de las señales de tránsito (n = 10)',
        total: 10,
        items: [
          { label: 'No', count: 8, pct: 80, color: '#A24C30' },
          { label: 'Algunas veces', count: 2, pct: 20, color: '#B6833E' },
          { label: 'Sí', count: 0, pct: 0, color: '#1A3A2A' }
        ]
      },
      {
        id: 'garzon-prioridad',
        title: 'Prioridad de mejora',
        subtitle: 'Acciones priorizadas por los participantes (n = 10)',
        total: 10,
        items: [
          { label: 'Mejorar señalización', count: 8, pct: 80, color: '#1A3A2A' },
          { label: 'Espacios para peatones', count: 2, pct: 20, color: '#7D5A38' },
          { label: 'Otras opciones (estacionamiento, control, educación vial)', count: 0, pct: 0, color: '#9BA39E' }
        ]
      },
      {
        id: 'garzon-peatones',
        title: 'Riesgos para peatones',
        subtitle: 'Percepción de riesgo peatonal en el casco urbano (n = 10)',
        total: 10,
        items: [
          { label: 'Sí', count: 10, pct: 100, color: '#A24C30' },
          { label: 'Algunas veces', count: 0, pct: 0, color: '#B6833E' },
          { label: 'No', count: 0, pct: 0, color: '#1A3A2A' }
        ]
      }
    ]
  };

  global.VocesPortal = global.VocesPortal || {};
  global.VocesPortal.DATA = PORTAL_DATA;
})(window);
