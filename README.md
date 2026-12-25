# Theme Park Studio — Website

Landing page oficial e informativa de **Theme Park Studio** *(nombre provisional)* por **OneTM Labs**.

- **Idiomas:** Español (`es`, predeterminado) e Inglés (`en`), los mismos idiomas disponibles en el juego.
- **Estado mostrado:** Proyecto en desarrollo activo (`v2.23.0`). **No incluye enlaces de descarga pública.**
- **Contenido:** Funciones del motor, vistas conceptuales interactivas, ecosistema de DLCs por APK, especificaciones técnicas, hoja de ruta pendiente y registro reciente de avances.

## Estructura

```
theme-park-studios-website/
├── index.html            # Estructura semántica y SEO
├── styles.css            # Estilos Vanilla CSS responsivos
├── app.js                # Controlador de idiomas, galería y renderizado dinámico
├── data/
│   └── project-data.js   # Fuente única de datos (ES y EN)
└── assets/               # Icono y arte conceptual
```

## Cómo actualizar el contenido

Toda la información visible (versión actual, estadísticas, funciones, DLCs, especificaciones, elementos pendientes y devlog) está centralizada en [`data/project-data.js`](data/project-data.js). Basta con editar ese archivo para actualizar tanto la versión en español como la versión en inglés.

## Publicación en GitHub Pages

El sitio es 100% estático (HTML + CSS + JS sin build step). Puedes publicarlo directamente activando **GitHub Pages** desde `Settings → Pages → Branch: main / (root)`.
