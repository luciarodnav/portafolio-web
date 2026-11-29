# Portafolio web · Lucía Rodríguez Navarro

Portafolio de arte (libro de artista, videoarte y videoensayo) para la asignatura de Apps y Arte Multimedia.

## Tecnologías

- Vue 3 + TypeScript
- Vue Router (rutas anidadas)
- Tailwind CSS
- shadcn-vue (Button, Badge, Sheet, Dialog)
- Iconos de Lucide

## Comandos

- `npm install`: instala las dependencias.
- `npm run dev`: servidor de desarrollo en local.
- `npm run build`: comprueba los tipos y genera la versión final.

## Estructura

- `src/datos/portafolio.ts`: contenido embebido (obras, statement, CV).
- `src/pages/`: páginas de la web.
- `src/components/`: componentes propios y de shadcn.
- `src/composables/`: lógica reutilizable (`useLetrasVivas`, `useLightbox`, `useReproductor`).