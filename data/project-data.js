/**
 * Theme Park Studio — Website Data (Single Source of Truth)
 * Update this file to refresh versions, features, DLCs, roadmap, specs, or changelog
 * in both Spanish (es) and English (en) simultaneously.
 */

window.TPS_DATA = {
  meta: {
    version: 'v2.23.0',
    versionCode: 47,
    packageId: 'com.themeparkstudio.app',
    developer: 'OneTM Labs',
    domain: 'park.onetm.ovh',
    email: 'support@onetm.ovh',
    year: '2026',
    defaultLang: 'es'
  },

  i18n: {
    es: {
      pageTitle: 'Theme Park Studio — Constructor de parques 3D (En desarrollo)',
      pageDesc: 'Descubre Theme Park Studio, un constructor de parques temáticos en 3D (en desarrollo en Android, planificado para Windows, Linux, macOS y posible iOS) con base offline y futuro backend online para amigos, visitas e ingresos.',
      nav: {
        features: 'Funciones',
        dlcs: 'DLCs',
        specs: 'Especificaciones',
        roadmap: 'Pendiente',
        devlog: 'Avances'
      },
      hero: {
        status: 'En desarrollo activo · Versión interna v2.23.0',
        title: 'Construye, dirige y comparte tu propio parque en 3D',
        subtitle: 'Theme Park Studio es un constructor y simulador de parques de atracciones en 3D con base jugable sin conexión y un backend online planificado para añadir amigos, visitar sus parques y que tus visitantes te generen dinero. Hoy se desarrolla sobre Android, con compatibilidad prevista para Windows, Linux, macOS y posiblemente iOS.',
        ctaPrimary: 'Explorar funciones',
        ctaSecondary: 'Ver lo pendiente',
        note: 'Nombre provisional · Sin descarga pública durante el desarrollo'
      },
      stats: [
        { value: 'Offline + Online', label: 'Base local + backend social planificado' },
        { value: 'Multiplataforma', label: 'Android · Windows · Linux · macOS · iOS*' },
        { value: 'v2.23.0', label: 'Compilación interna' },
        { value: 'ES / EN', label: 'Idiomas integrados' }
      ],
      showcase: {
        eyebrow: 'Vistas del proyecto',
        title: 'Una experiencia pensada para crear y vivir el parque',
        conceptBadge: 'Arte conceptual',
        tabs: [
          {
            id: 'builder',
            label: 'Constructor 3D',
            image: 'assets/hero-park.jpg',
            alt: 'Vista isométrica conceptual de un parque temático 3D soleado con montaña rusa y noria',
            heading: 'Diseño libre con curvas, puentes y túneles',
            text: 'Coloca atracciones, puestos, caminos, lagos y montañas rusas completas que puedes mover y rotar con vista previa fantasma en tiempo real.'
          },
          {
            id: 'night',
            label: 'Clima y noche',
            image: 'assets/night-park.jpg',
            alt: 'Vista conceptual del parque al atardecer con luces cálidas de feria y torre de caída',
            heading: 'Ciclo día/noche y meteorología dinámica',
            text: 'Iluminación fílmica ACES en modos Auto, Día, Atardecer y Noche, acompañada de tormentas eléctricas con destellos, truenos y viento con lluvia inclinada.'
          },
          {
            id: 'avatar',
            label: 'Modo Avatar',
            image: 'assets/avatar-pov.jpg',
            alt: 'Vista conceptual en primera persona caminando por un paseo del parque frente a un looping',
            heading: 'Visita parques en primera persona (tuyo y futuros de amigos)',
            text: 'Camina con joystick analógico y cámara libre, sube a las atracciones, usa los aseos y genera ingresos al interactuar. Es la base directa para las futuras visitas online a parques de amigos.'
          },
          {
            id: 'winter',
            label: 'Futuro DLC Navidad',
            image: 'assets/winter-dlc.jpg',
            alt: 'Arte conceptual del futuro DLC de Navidad con nieve, noria iluminada y puestos festivos',
            heading: 'Próxima expansión estacional planificada',
            text: 'El motor ya incluye el registro TPS_SEASONAL_PROPS listo para conectar nieve, puestos festivos, atracciones invernales y un mini-acto de historia navideña.'
          }
        ]
      },
      features: {
        eyebrow: 'Bondades y funciones',
        title: 'Todo lo que ya integra el motor',
        subtitle: 'Un núcleo 3D portátil y ligero que funciona hoy en Android sin depender de servidores, y que está preparado para escalar a escritorio, posiblemente iOS y funciones online con amigos.',
        items: [
          {
            icon: 'coaster',
            title: 'Montañas rusas y mundo 3D',
            text: 'Motor Three.js 0.160.0 con mapeo de tonos fílmico ACES, trazados con loopings, puentes y túneles, teleférico, zoo, colinas y traslado completo de montañas rusas con ghostTrack en vivo.'
          },
          {
            icon: 'story',
            title: 'Historia: El Legado del Valle',
            text: 'Modo Historia completo de 4 actos y 16 capítulos con elecciones ramificadas, misiones secundarias y Diario del Parque, además de un tutorial guiado de 16 pasos.'
          },
          {
            icon: 'economy',
            title: 'Carrera, Libre y Economía real',
            text: 'Selector de dificultad incluida Extrema (red eléctrica con generadores 1×1 y radio de 12 casillas), préstamos bancarios, riesgo real de rescate/bancarrota y resumen de bienvenida al continuar.'
          },
          {
            icon: 'weather',
            title: 'Clima vivo y puestos de temporada',
            text: 'Estados de sol, nubes, lluvia, viento fuerte y tormenta eléctrica con destello en pantalla y ráfagas. Los visitantes reaccionan y compran paraguas, gorras de sol y bufandas/gorros.'
          },
          {
            icon: 'audio',
            title: 'Audio procedural y espacial',
            text: 'Música ambiental de día y noche, murmullo de público, lluvia, truenos, gritos en atracciones y efectos cómicos en puestos y aseos con 4 controles independientes (Música, Ambiente, Puestos, UI).'
          },
          {
            icon: 'tools',
            title: 'Edición táctil y herramientas Pro',
            text: 'Pulsación larga o botón Mover con rotación y vista previa, Deshacer (↩ / Ctrl+Z), plantillas 3×3, 5 ranuras con miniaturas 3D, exportar/importar JSON, mapas de calor, POV bloqueado y registro diagnóstico.'
          }
        ]
      },
      dlcs: {
        eyebrow: 'Arquitectura modular',
        title: 'Sistema de expansiones DLC',
        subtitle: 'Cada expansión se empaqueta como módulo independiente (actualmente por APK en Android) usando las mismas primitivas 3D del juego base mediante DlcManager.kt y AssetServer.kt.',
        devBadge: 'Integrado en desarrollo',
        items: [
          {
            name: 'Modo Avatar Visitante',
            version: 'v2.4.0',
            minGame: 'Base ≥ v1.6.0',
            desc: 'Modo independiente desde el Menú Principal ("Visitar parque"). Sienta la base jugable para visitar en primera persona tanto tus parques como, en el futuro, los de tus amigos.',
            highlights: [
              'Historia de 6 capítulos y retos propios (🎯 Retos)',
              'Trabajos activos: limpiar basura (+12 €), arreglar mobiliario (+18 €) y reparar averías (+40 €)',
              'Botón "Usar aseos" e ingresos reales reflejados en Carrera y Modo Libre'
            ]
          },
          {
            name: 'Pack Feria Clásica',
            version: 'v1.0.0',
            minGame: 'Base ≥ v1.1.0',
            desc: 'Añade tres nuevas atracciones 3D construidas con el kit visual nativo del motor para mantener total coherencia estética.',
            highlights: [
              'Estrella Giratoria',
              'Oruga Musical',
              'Torre Cósmica'
            ]
          },
          {
            name: '6 Parques Temáticos Precargados',
            version: 'v1.0.0',
            minGame: 'Base ≥ v2.0.0',
            desc: 'Desbloquea seis parques completos listos para explorar, dirigir o rediseñar desde el primer minuto.',
            highlights: [
              'Fiordo del Dragón · Laguna del Caribe · Picos Alpinos',
              'Safari de la Sabana · Ciudad Neón · Reino Infantil'
            ]
          }
        ]
      },
      specs: {
        eyebrow: 'Ficha técnica',
        title: 'Especificaciones del proyecto',
        subtitle: 'Un núcleo web 3D portátil con capa de abstracción multiplataforma preparada para escritorio, posible iOS y servicios online.',
        rows: [
          { label: 'Nombre provisional', value: 'Theme Park Studio' },
          { label: 'Estudio / Desarrollador', value: 'OneTM Labs' },
          { label: 'Versión interna actual', value: 'v2.23.0 (versionCode 47)' },
          { label: 'Estado de publicación', value: 'En desarrollo — sin descarga pública' },
          { label: 'Plataforma actual (en dev)', value: 'Android (minSdk 24 · targetSdk 35 · arm64-v8a)' },
          { label: 'Plataformas previstas', value: 'Windows, Linux, macOS y posiblemente iOS (*)' },
          { label: 'Modo de juego / Red', value: 'Jugable offline + backend online planificado (amigos, visitas e ingresos)' },
          { label: 'Motor 3D y render', value: 'Three.js 0.160.0 + ACES Filmic Tone Mapping' },
          { label: 'Host Android actual', value: 'Kotlin WebView (com.themeparkstudio.app)' },
          { label: 'Capa multiplataforma', value: 'platform.js (AndroidBridge / futuro LPDesktopBridge e iOS)' },
          { label: 'Sistema de idiomas', value: 'LPI18N (.strings) — Español (€) e Inglés ($)' },
          { label: 'Firma y CI', value: 'Keystore privado en GitHub Secrets + GitHub Actions' }
        ]
      },
      roadmap: {
        eyebrow: 'Transparencia de desarrollo',
        title: 'Qué tenemos pendiente de integrar',
        subtitle: 'Estas son las plataformas, el backend online social y las expansiones planificadas para las próximas fases del proyecto.',
        statusLabels: {
          planned: 'Planificado',
          ongoing: 'En progreso',
          future: 'Próxima fase'
        },
        groups: [
          {
            title: 'Multiplataforma y núcleo',
            items: [
              {
                status: 'planned',
                name: 'Windows, Linux y macOS',
                desc: 'Empaquetar el mismo núcleo Three.js con Tauri o Electron mediante platform.js, con soporte nativo para teclado/ratón y Steamworks SDK.'
              },
              {
                status: 'planned',
                name: 'Posible versión para iOS',
                desc: 'Reutilizar el bundle web 3D dentro de un contenedor nativo iOS adaptado a gestos táctiles y servicios del sistema.'
              },
              {
                status: 'ongoing',
                name: 'Pulido gráfico y rendimiento',
                desc: 'Mejorar geometrías, texturas, iluminación nocturna y rendimiento en parques grandes con muchos visitantes y atracciones.'
              }
            ]
          },
          {
            title: 'Backend online y amigos',
            items: [
              {
                status: 'planned',
                name: 'Sistema de amigos e interacción social',
                desc: 'Backend online para añadir amigos, explorar sus parques y conectar cuentas entre plataformas.'
              },
              {
                status: 'planned',
                name: 'Visitas a parques con ingresos reales',
                desc: 'Los jugadores podrán visitar los parques de sus amigos en Modo Avatar, consumir, usar atracciones y hacer que el dueño del parque gane dinero real dentro del juego.'
              },
              {
                status: 'future',
                name: 'Cross-save, planos y noticias web',
                desc: 'Sincronización en la nube entre dispositivos, compartir plantillas por código corto y feed remoto de novedades.'
              }
            ]
          },
          {
            title: 'Expansiones DLC y logros',
            items: [
              {
                status: 'planned',
                name: 'DLC Navidad (Christmas Pack)',
                desc: 'Decoración nevada, atracciones invernales, puestos festivos y un mini-acto de historia de 3 a 5 capítulos conectado a g-story-v2.js.'
              },
              {
                status: 'planned',
                name: 'Actos de historia modulares',
                desc: 'Paquetes de capítulos adicionales cargables directamente por el motor del Modo Historia.'
              },
              {
                status: 'future',
                name: 'Logros en Google Play Games y Steam',
                desc: 'Integración de logros y presencia social a través de LPPlatform y LPSocial.'
              }
            ]
          }
        ],
        noDownloadBox: {
          title: 'Sin descargas públicas todavía',
          text: 'Theme Park Studio sigue en fase de desarrollo activo y pruebas internas. Cuando exista una versión pública lista, los canales oficiales se anunciarán directamente en esta página.'
        }
      },
      devlog: {
        eyebrow: 'Últimos avances',
        title: 'Registro reciente de desarrollo',
        subtitle: 'Resumen de las versiones internas publicadas recientemente en el repositorio principal.',
        items: [
          {
            version: 'v2.23.0',
            title: 'Banner de ingresos Avatar en Libre y trabajos activos',
            text: 'El banner de ingresos por visitas en Modo Avatar aparece ahora también en Modo Libre. En Avatar DLC v2.4.0 se generan basura y averías reales periódicas para ganar dinero limpiando (+12 €) o reparando (+40 €), y se elimina el aviso inferior de cámara.'
          },
          {
            version: 'v2.22.0',
            title: 'Trabajos en Avatar, usar aseos y arreglo del HUD',
            text: 'Corregida la recuperación del menú de construcción al salir de Avatar. El botón de Novedades muestra avance con etiqueta NUEVO, los aseos dicen "Usar aseos" y el Resumen de Carrera contabiliza las ganancias generadas por Avatar.'
          },
          {
            version: 'v2.21.0',
            title: 'Icono Deshacer nítido e historia de 6 capítulos en Avatar',
            text: 'Mejorado el contraste de los iconos Deshacer (↩) y Menú (≡) en la barra oscura. En Avatar DLC v2.2.0 el botón Menú vuelve directo al Menú Principal y se sustituye el dinero pasivo por 6 capítulos y retos propios.'
          },
          {
            version: 'v2.20.0 – v2.20.2',
            title: 'Avatar como modo independiente y tone mapping ACES',
            text: 'El Modo Avatar pasa al Menú Principal ("Visitar parque") con selector de ranuras y HUD de construcción completamente oculto. Añadido mapeo ACES y registro TPS_SEASONAL_PROPS para el futuro DLC de Navidad.'
          },
          {
            version: 'v2.19.0',
            title: 'Tutorial guiado ampliado a 16 pasos',
            text: 'Cubre los sistemas recientes: clima y tiendas de temporada (paraguas, gorras y bufandas), energía con generadores 1×1 en Extrema, préstamos/bancarrota y el Modo Historia "El Legado del Valle".'
          },
          {
            version: 'v2.18.0',
            title: 'Bancarrota, tormentas visibles y progresión exigente',
            text: 'Penalización real tras 2 meses por debajo de −5.000 €, tormentas con destello y trueno, viento con lluvia inclinada, logros/I+D más exigentes y resumen de bienvenida al continuar Carrera.'
          }
        ]
      },
      footer: {
        tagline: 'Constructor de parques temáticos en 3D desarrollado por OneTM Labs. (*) Windows, Linux, macOS e iOS están en la hoja de ruta junto al backend online social.',
        updateNote: 'Actualizaciones de contenido centralizadas en data/project-data.js.',
        rights: 'Todos los derechos reservados.'
      }
    },

    en: {
      pageTitle: 'Theme Park Studio — 3D Theme Park Builder (In Development)',
      pageDesc: 'Explore Theme Park Studio, a 3D theme park builder (in active development on Android, planned for Windows, Linux, macOS and possibly iOS) with an offline-capable core and a planned online social backend for friends, park visits and revenue.',
      nav: {
        features: 'Features',
        dlcs: 'DLCs',
        specs: 'Specs',
        roadmap: 'Roadmap',
        devlog: 'Devlog'
      },
      hero: {
        status: 'Active development · Internal build v2.23.0',
        title: 'Build, manage and share your own 3D theme park',
        subtitle: 'Theme Park Studio is a 3D theme park builder and simulator with an offline-capable core and a planned online backend so you can add friends, visit their parks, and earn in-game revenue from visitors. Currently developed on Android, with planned support for Windows, Linux, macOS and possibly iOS.',
        ctaPrimary: 'Explore features',
        ctaSecondary: 'View roadmap',
        note: 'Provisional title · No public download during active development'
      },
      stats: [
        { value: 'Offline + Online', label: 'Local core + planned social backend' },
        { value: 'Cross-platform', label: 'Android · Windows · Linux · macOS · iOS*' },
        { value: 'v2.23.0', label: 'Internal build' },
        { value: 'ES / EN', label: 'Built-in languages' }
      ],
      showcase: {
        eyebrow: 'Project views',
        title: 'Designed to create and experience every corner of your park',
        conceptBadge: 'Concept art',
        tabs: [
          {
            id: 'builder',
            label: '3D Builder',
            image: 'assets/hero-park.jpg',
            alt: 'Conceptual isometric view of a sunny 3D theme park with a roller coaster and Ferris wheel',
            heading: 'Freeform layout with curves, bridges and tunnels',
            text: 'Place rides, stalls, pathways, lakes and complete roller coasters you can move and rotate with a live ghost preview.'
          },
          {
            id: 'night',
            label: 'Weather & night',
            image: 'assets/night-park.jpg',
            alt: 'Conceptual twilight view of the park with warm fairground lights and a cosmic drop tower',
            heading: 'Day/night cycle and dynamic weather',
            text: 'ACES filmic lighting across Auto, Day, Sunset and Night modes, paired with lightning storms, thunder rumbles and slanted wind-driven rain.'
          },
          {
            id: 'avatar',
            label: 'Avatar Mode',
            image: 'assets/avatar-pov.jpg',
            alt: 'Conceptual first-person view walking along a park promenade toward a coaster loop',
            heading: 'Walk parks in first person (yours & soon friends’)',
            text: 'Walk with an analog joystick and free-look camera, ride attractions, use restrooms and generate revenue through interactions — the direct foundation for future online friend park visits.'
          },
          {
            id: 'winter',
            label: 'Christmas DLC',
            image: 'assets/winter-dlc.jpg',
            alt: 'Concept art for the planned Christmas DLC with snow, illuminated Ferris wheel and festive stalls',
            heading: 'Next planned seasonal expansion',
            text: 'The engine already exposes the TPS_SEASONAL_PROPS registry, ready to plug in snow-covered props, winter rides, festive stalls and a holiday mini-story act.'
          }
        ]
      },
      features: {
        eyebrow: 'Strengths & features',
        title: 'Everything already built into the engine',
        subtitle: 'A lightweight, portable 3D core that currently runs offline on Android and is architected to scale to desktop, possibly iOS, and online social features with friends.',
        items: [
          {
            icon: 'coaster',
            title: 'Roller coasters & 3D world',
            text: 'Three.js 0.160.0 engine with ACES filmic tone mapping, coaster tracks with loops, bridges and tunnels, cable cars, zoo, hills, and full coaster relocation with live ghostTrack.'
          },
          {
            icon: 'story',
            title: 'Story Mode: Valley Legacy',
            text: 'Full 4-Act, 16-Chapter Story Mode featuring branching choices, side quests and a Park Diary, alongside a 16-step guided starter tutorial.'
          },
          {
            icon: 'economy',
            title: 'Career, Sandbox & real economy',
            text: 'Difficulty selector including Extreme (power grid with 1×1 generators and 12-tile radius), bank loans, real bailout/bankruptcy penalties, and Career welcome-back summaries.'
          },
          {
            icon: 'weather',
            title: 'Live weather & seasonal stalls',
            text: 'Sun, clouds, rain, strong wind and thunderstorms with screen lightning flash and gusts. Guests react realistically and buy umbrellas, sun caps, and scarves/beanies.'
          },
          {
            icon: 'audio',
            title: 'Procedural spatial audio',
            text: 'Day/night ambient music chords, crowd babble, rain bed, thunder, spatial ride cheers, and playful stall/restroom SFX with 4 independent sliders (Music, Ambience, Stalls, UI).'
          },
          {
            icon: 'tools',
            title: 'Touch editing & Pro tools',
            text: 'Long-press or Move button with live ghost preview & rotation, Undo (↩ / Ctrl+Z), 3×3 blueprints, 5 save slots with 3D thumbnails, JSON export/import, heatmaps, locked Guest POV, and built-in diagnostics.'
          }
        ]
      },
      dlcs: {
        eyebrow: 'Modular architecture',
        title: 'Modular DLC expansion system',
        subtitle: 'Each expansion ships as an independent module (currently APK-based on Android) sharing the exact same 3D primitives as the base game via DlcManager.kt and AssetServer.kt.',
        devBadge: 'Integrated in dev',
        items: [
          {
            name: 'Visitor Avatar Mode',
            version: 'v2.4.0',
            minGame: 'Base ≥ v1.6.0',
            desc: 'Standalone Main Menu mode ("Visit park"). Lays the playable foundation to visit both your own parks and, in the future, your friends’ parks in first person.',
            highlights: [
              '6-chapter Visitor story & challenges (🎯 Challenges)',
              'Active jobs: clean litter (+€12), fix furniture (+€18) and repair breakdowns (+€40)',
              '"Use restroom" interaction & real revenue banners in Career and Sandbox'
            ]
          },
          {
            name: 'Classic Fairground Pack',
            version: 'v1.0.0',
            minGame: 'Base ≥ v1.1.0',
            desc: 'Adds three brand-new 3D rides built with the engine’s native visual kit for seamless art-style consistency.',
            highlights: [
              'Spinning Star',
              'Musical Caterpillar',
              'Cosmic Tower'
            ]
          },
          {
            name: '6 Pre-built Theme Parks',
            version: 'v1.0.0',
            minGame: 'Base ≥ v2.0.0',
            desc: 'Unlocks six complete theme parks ready to explore, manage or remodel right away.',
            highlights: [
              'Dragon Fjord · Caribbean Lagoon · Alpine Peaks',
              'Savanna Safari · Neon City · Kids\' Kingdom'
            ]
          }
        ]
      },
      specs: {
        eyebrow: 'Technical sheet',
        title: 'Project specifications',
        subtitle: 'A portable 3D web core with a cross-platform abstraction layer built for desktop, possibly iOS, and future online services.',
        rows: [
          { label: 'Provisional title', value: 'Theme Park Studio' },
          { label: 'Studio / Developer', value: 'OneTM Labs' },
          { label: 'Current internal build', value: 'v2.23.0 (versionCode 47)' },
          { label: 'Release status', value: 'In development — no public download' },
          { label: 'Current platform (in dev)', value: 'Android (minSdk 24 · targetSdk 35 · arm64-v8a)' },
          { label: 'Planned platforms', value: 'Windows, Linux, macOS and possibly iOS (*)' },
          { label: 'Play mode / Networking', value: 'Offline-capable core + planned online backend (friends, visits & revenue)' },
          { label: '3D engine & rendering', value: 'Three.js 0.160.0 + ACES Filmic Tone Mapping' },
          { label: 'Current Android host', value: 'Kotlin WebView (com.themeparkstudio.app)' },
          { label: 'Cross-platform layer', value: 'platform.js (AndroidBridge / future LPDesktopBridge & iOS)' },
          { label: 'Localization system', value: 'LPI18N (.strings) — Spanish (€) & English ($)' },
          { label: 'Signing & CI', value: 'Private keystore in GitHub Secrets + GitHub Actions' }
        ]
      },
      roadmap: {
        eyebrow: 'Development transparency',
        title: 'What is still pending to integrate',
        subtitle: 'Planned target platforms, the online social backend, and expansions scheduled for upcoming phases of development.',
        statusLabels: {
          planned: 'Planned',
          ongoing: 'In progress',
          future: 'Next phase'
        },
        groups: [
          {
            title: 'Multiplatform & core',
            items: [
              {
                status: 'planned',
                name: 'Windows, Linux & macOS',
                desc: 'Wrap the shared Three.js core with Tauri or Electron via platform.js, with native mouse/keyboard support and Steamworks SDK.'
              },
              {
                status: 'planned',
                name: 'Possible iOS version',
                desc: 'Reuse the 3D web bundle inside a native iOS shell tailored for touch gestures and platform services.'
              },
              {
                status: 'ongoing',
                name: 'Graphical polish & performance',
                desc: 'Upgraded ride geometry, textures, night lighting and tuning for large parks with high guest and ride counts.'
              }
            ]
          },
          {
            title: 'Online backend & friends',
            items: [
              {
                status: 'planned',
                name: 'Friends system & social interaction',
                desc: 'Online backend to add friends, browse their parks and link accounts across platforms.'
              },
              {
                status: 'planned',
                name: 'Friend park visits with real revenue',
                desc: 'Players will visit friends’ parks in Avatar Mode, ride attractions and buy items so the park owner earns real in-game money.'
              },
              {
                status: 'future',
                name: 'Cross-save, blueprints & web news',
                desc: 'Cloud save sync across devices, short-code blueprint sharing and a remote news feed.'
              }
            ]
          },
          {
            title: 'DLC expansions & achievements',
            items: [
              {
                status: 'planned',
                name: 'Christmas DLC Pack',
                desc: 'Snow-covered props, winter rides, festive stalls and a 3–5 chapter holiday mini-story act plugged into g-story-v2.js.'
              },
              {
                status: 'planned',
                name: 'Modular Story Acts',
                desc: 'Additional chapter packs loaded directly by the Story Mode engine.'
              },
              {
                status: 'future',
                name: 'Google Play Games & Steam achievements',
                desc: 'Achievements and social presence integration powered by LPPlatform and LPSocial.'
              }
            ]
          }
        ],
        noDownloadBox: {
          title: 'No public downloads yet',
          text: 'Theme Park Studio is still in active development and internal testing. Official release channels will be announced right here once a public version is ready.'
        }
      },
      devlog: {
        eyebrow: 'Recent progress',
        title: 'Latest development log',
        subtitle: 'Summary of recent internal builds shipped in the main project repository.',
        items: [
          {
            version: 'v2.23.0',
            title: 'Sandbox Avatar revenue banner & active jobs',
            text: 'Avatar Visitor revenue banners now also show when loading Sandbox parks. Avatar DLC v2.4.0 actively spawns path litter and periodic breakdowns so you can earn money cleaning (+€12) and repairing (+€40), while removing the bottom look hint.'
          },
          {
            version: 'v2.22.0',
            title: 'Avatar jobs, restroom interaction & HUD fix',
            text: 'Fixed missing build HUD after leaving Avatar mode. The News tile now previews the latest version with a NEW badge, restrooms show "Use restroom", and Career Summary displays total Avatar revenue earned.'
          },
          {
            version: 'v2.21.0',
            title: 'Crisp Undo icon & 6-chapter Avatar story',
            text: 'Improved contrast on Undo (↩) and Menu (≡) icons in the dark top bar. Avatar DLC v2.2.0 returns straight to the Main Menu and replaces passive money gain with a 6-chapter story and challenges.'
          },
          {
            version: 'v2.20.0 – v2.20.2',
            title: 'Standalone Avatar mode & ACES tone mapping',
            text: 'Avatar Visitor moved into the Main Menu ("Visit park") with a save-slot picker and hidden build HUD. Added ACES filmic tone mapping and the TPS_SEASONAL_PROPS registry for the future Christmas DLC.'
          },
          {
            version: 'v2.19.0',
            title: 'Guided tutorial expanded to 16 steps',
            text: 'Covers the newest systems: weather & seasonal stalls (umbrellas, sun caps, scarves), 1×1 generators & power grid on Extreme, bank loans/bankruptcy warnings, and "Valley Legacy" Story Mode.'
          },
          {
            version: 'v2.18.0',
            title: 'Bankruptcy, visible storms & tighter progression',
            text: 'Real bailout/bankruptcy penalty after 2 months below −€5,000, visible thunderstorms and wind gusts, tighter R&D/achievements, and a Career welcome-back summary modal.'
          }
        ]
      },
      footer: {
        tagline: '3D theme park builder crafted by OneTM Labs. (*) Windows, Linux, macOS and iOS are on the roadmap alongside the online social backend.',
        updateNote: 'Content updates are centralized in data/project-data.js.',
        rights: 'All rights reserved.'
      }
    }
  }
};
