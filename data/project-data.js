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
      pageDesc: 'Descubre Theme Park Studio, un constructor de parques temáticos en 3D con Three.js y Kotlin para Android. Funciones, DLCs modulares, especificaciones y hoja de ruta.',
      nav: {
        features: 'Funciones',
        dlcs: 'DLCs',
        specs: 'Especificaciones',
        roadmap: 'Pendiente',
        devlog: 'Avances'
      },
      hero: {
        status: 'En desarrollo activo · Versión interna v2.23.0',
        title: 'Construye, dirige y recorre tu propio parque en 3D',
        subtitle: 'Theme Park Studio es un simulador y constructor de parques de atracciones 100% offline con Three.js y host nativo Kotlin para Android. Sin descargas públicas todavía: sigue aquí todas sus funciones y lo que queda por integrar.',
        ctaPrimary: 'Explorar funciones',
        ctaSecondary: 'Ver lo pendiente',
        note: 'Nombre provisional · Sin descarga pública durante el desarrollo'
      },
      stats: [
        { value: '100%', label: 'Offline (sin conexión)' },
        { value: 'v2.23.0', label: 'Compilación interna' },
        { value: '3 DLCs', label: 'Módulos APK activos' },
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
            heading: 'Visita tu parque en primera persona',
            text: 'Camina con joystick analógico y cámara libre, sube a tus atracciones, usa los aseos, gana dinero limpiando o reparando y vive su propia historia de 6 capítulos.'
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
        subtitle: 'Cada sistema ha sido diseñado para funcionar de forma fluida en smartphones y tablets Android sin depender de servidores externos.',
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
        title: 'Sistema de expansiones DLC por APK',
        subtitle: 'Cada expansión se empaqueta como módulo independiente sin icono propio, usando las mismas primitivas 3D del juego base mediante DlcManager.kt y AssetServer.kt.',
        devBadge: 'Integrado en desarrollo',
        items: [
          {
            name: 'Modo Avatar Visitante',
            version: 'v2.4.0',
            minGame: 'Base ≥ v1.6.0',
            desc: 'Modo independiente desde el Menú Principal ("Visitar parque"). Camina en primera persona con joystick analógico, cámara libre y colisiones reales.',
            highlights: [
              'Historia de 6 capítulos y retos propios (🎯 Retos)',
              'Trabajos activos: limpiar basura (+12 €), arreglar mobiliario (+18 €) y reparar averías (+40 €)',
              'Botón "Usar aseos" e ingresos reflejados en Carrera y Modo Libre'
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
        subtitle: 'Diseñado con arquitectura limpia, offline-first y preparada para crecer hacia escritorio y futuras expansiones.',
        rows: [
          { label: 'Nombre provisional', value: 'Theme Park Studio' },
          { label: 'Estudio / Desarrollador', value: 'OneTM Labs' },
          { label: 'Versión interna actual', value: 'v2.23.0 (versionCode 47)' },
          { label: 'Estado de publicación', value: 'En desarrollo — sin descarga pública' },
          { label: 'Motor 3D y render', value: 'Three.js 0.160.0 + ACES Filmic Tone Mapping' },
          { label: 'Host nativo Android', value: 'Kotlin WebView (com.themeparkstudio.app)' },
          { label: 'Compatibilidad Android', value: 'minSdk 24 · targetSdk 35 · arm64-v8a' },
          { label: 'Funcionamiento offline', value: '100% local (Three.js + fuentes Rubik y Secular One)' },
          { label: 'Sistema de idiomas', value: 'LPI18N (.strings) — Español (€) e Inglés ($)' },
          { label: 'Interfaz', value: 'Console Edition oscura translúcida con cajones deslizables' },
          { label: 'Capa multiplataforma', value: 'platform.js (AndroidBridge / futuro LPDesktopBridge)' },
          { label: 'Firma y CI', value: 'Keystore privado en GitHub Secrets + GitHub Actions' }
        ]
      },
      roadmap: {
        eyebrow: 'Transparencia de desarrollo',
        title: 'Qué tenemos pendiente de integrar',
        subtitle: 'Estas son las mejoras, expansiones y funciones en red planificadas para próximas fases del proyecto.',
        statusLabels: {
          planned: 'Planificado',
          ongoing: 'En progreso',
          future: 'Fase futura'
        },
        groups: [
          {
            title: 'Próximas mejoras prioritarias',
            items: [
              {
                status: 'planned',
                name: 'Versiones de escritorio (Windows / Linux / macOS)',
                desc: 'Empaquetar el mismo bundle offline mediante Tauri o Electron aprovechando la capa platform.js y abriendo soporte para Steamworks SDK.'
              },
              {
                status: 'ongoing',
                name: 'Pulido gráfico continuo',
                desc: 'Mejorar geometrías y texturas de atracciones, iluminación decorativa nocturna y preparación de props estacionales.'
              },
              {
                status: 'planned',
                name: 'Optimización de rendimiento en gama media',
                desc: 'Ajustes de lotes de geometría y perfiles gráficos para parques con gran número de visitantes y atracciones simultáneas.'
              }
            ]
          },
          {
            title: 'Futuros paquetes DLC',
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
              }
            ]
          },
          {
            title: 'Online y comunidad (fase posterior)',
            items: [
              {
                status: 'future',
                name: 'Feed de noticias web opcional',
                desc: 'Conectar un endpoint remoto ligero para actualizar el panel de Novedades sin esperar a una nueva APK.'
              },
              {
                status: 'future',
                name: 'Cross-save y visitas a parques',
                desc: 'Sincronización de partidas en la nube, visita a parques de amigos y compartición de plantillas mediante códigos cortos.'
              },
              {
                status: 'future',
                name: 'Logros en Google Play Games y Steam',
                desc: 'Integración de logros y presencia a través de LPPlatform y LPSocial.'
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
        tagline: 'Constructor de parques temáticos en 3D desarrollado por OneTM Labs. Página informativa en actualización continua.',
        updateNote: 'Actualizaciones de contenido centralizadas en data/project-data.js.',
        rights: 'Todos los derechos reservados.'
      }
    },

    en: {
      pageTitle: 'Theme Park Studio — 3D Theme Park Builder (In Development)',
      pageDesc: 'Explore Theme Park Studio, an offline-first 3D theme park builder powered by Three.js and native Kotlin for Android. Features, modular DLCs, technical specs, and roadmap.',
      nav: {
        features: 'Features',
        dlcs: 'DLCs',
        specs: 'Specs',
        roadmap: 'Roadmap',
        devlog: 'Devlog'
      },
      hero: {
        status: 'Active development · Internal build v2.23.0',
        title: 'Build, manage and walk your own 3D theme park',
        subtitle: 'Theme Park Studio is a 100% offline 3D theme park builder and simulator powered by Three.js and a native Kotlin Android host. No public downloads yet — follow its features and upcoming integrations right here.',
        ctaPrimary: 'Explore features',
        ctaSecondary: 'View roadmap',
        note: 'Provisional title · No public download during active development'
      },
      stats: [
        { value: '100%', label: 'Offline (no connection needed)' },
        { value: 'v2.23.0', label: 'Internal build' },
        { value: '3 DLCs', label: 'Active APK modules' },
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
            heading: 'Explore your park in first person',
            text: 'Walk with an analog joystick and free-look camera, ride attractions, use restrooms, earn money cleaning or repairing, and play a 6-chapter Visitor story.'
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
        subtitle: 'Every system is crafted to run smoothly on Android smartphones and tablets with zero external server dependency.',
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
        title: 'APK-based DLC expansion system',
        subtitle: 'Each expansion ships as a standalone launcher-less APK module sharing the exact same 3D primitives as the base game via DlcManager.kt and AssetServer.kt.',
        devBadge: 'Integrated in dev',
        items: [
          {
            name: 'Visitor Avatar Mode',
            version: 'v2.4.0',
            minGame: 'Base ≥ v1.6.0',
            desc: 'Standalone Main Menu mode ("Visit park"). Walk in first person with an analog joystick, free-look camera and real collisions.',
            highlights: [
              '6-chapter Visitor story & challenges (🎯 Challenges)',
              'Active jobs: clean litter (+€12), fix furniture (+€18) and repair breakdowns (+€40)',
              '"Use restroom" interaction & revenue banners in Career and Sandbox'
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
        subtitle: 'Built with a clean, offline-first architecture designed to scale cleanly to desktop and future expansions.',
        rows: [
          { label: 'Provisional title', value: 'Theme Park Studio' },
          { label: 'Studio / Developer', value: 'OneTM Labs' },
          { label: 'Current internal build', value: 'v2.23.0 (versionCode 47)' },
          { label: 'Release status', value: 'In development — no public download' },
          { label: '3D engine & rendering', value: 'Three.js 0.160.0 + ACES Filmic Tone Mapping' },
          { label: 'Native Android host', value: 'Kotlin WebView (com.themeparkstudio.app)' },
          { label: 'Android compatibility', value: 'minSdk 24 · targetSdk 35 · arm64-v8a' },
          { label: 'Offline support', value: '100% local (Three.js + Rubik & Secular One fonts)' },
          { label: 'Localization system', value: 'LPI18N (.strings) — Spanish (€) & English ($)' },
          { label: 'Interface style', value: 'Dark-glass Console Edition with slide-in drawers' },
          { label: 'Cross-platform layer', value: 'platform.js (AndroidBridge / future LPDesktopBridge)' },
          { label: 'Signing & CI', value: 'Private keystore in GitHub Secrets + GitHub Actions' }
        ]
      },
      roadmap: {
        eyebrow: 'Development transparency',
        title: 'What is still pending to integrate',
        subtitle: 'Planned enhancements, expansions and online systems scheduled for upcoming phases of development.',
        statusLabels: {
          planned: 'Planned',
          ongoing: 'In progress',
          future: 'Later phase'
        },
        groups: [
          {
            title: 'High-priority next enhancements',
            items: [
              {
                status: 'planned',
                name: 'Desktop builds (Windows / Linux / macOS)',
                desc: 'Wrap the same offline bundle with Tauri or Electron using platform.js, opening native support for Steamworks SDK.'
              },
              {
                status: 'ongoing',
                name: 'Ongoing graphical polish pass',
                desc: 'Upgrade ride geometry and textures, richer night decorative lighting, and seasonal prop hooks.'
              },
              {
                status: 'planned',
                name: 'Mid-range device performance tuning',
                desc: 'Geometry batching and quality-tier refinements for large parks with high guest and ride counts.'
              }
            ]
          },
          {
            title: 'Future DLC packs',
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
              }
            ]
          },
          {
            title: 'Online & community (later phase)',
            items: [
              {
                status: 'future',
                name: 'Optional web news feed',
                desc: 'Connect a lightweight remote endpoint for the News panel without requiring a full APK update.'
              },
              {
                status: 'future',
                name: 'Cloud cross-save & park visits',
                desc: 'Cross-device save sync, visiting friends’ parks, and short-code blueprint sharing.'
              },
              {
                status: 'future',
                name: 'Google Play Games & Steam achievements',
                desc: 'Achievements and presence integration powered by LPPlatform and LPSocial.'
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
        tagline: '3D theme park builder crafted by OneTM Labs. Informational page kept continuously up to date.',
        updateNote: 'Content updates are centralized in data/project-data.js.',
        rights: 'All rights reserved.'
      }
    }
  }
};
