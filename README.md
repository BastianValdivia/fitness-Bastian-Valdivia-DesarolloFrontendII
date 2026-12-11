# DemonFit - Seguimiento de entrenamientos

Aplicación React que lista entrenamientos (API REST mock) y muestra el detalle de cada uno (API GraphQL mock).
Los usuarios pueden guardar entrenamientos en su plan, marcarlos como hechos y ver su avance en "Mis Rutinas" (se guarda en el navegador con `localStorage`).
Incluye pruebas unitarias (Jest + React Testing Library + MSW), Linting (ESLint) y pruebas E2E (Cypress).

## Requisitos
- Node.js 18 o superior

## Instalación
```bash
npm install
```

## Comandos
| Comando | Qué hace |
|---|---|
| `npm run dev` | Levanta el servidor mock (puerto 4000) y la app (puerto 3000) |
| `npm run mock-server` | Solo el servidor mock (REST `/api/workouts` y GraphQL `/graphql`) |
| `npm start` | Solo la app (puerto 3000) |
| `npm test` | Pruebas unitarias en modo interactivo |
| `npm run test:coverage` | Pruebas unitarias con reporte de cobertura (mínimo 70% Stmts, Funcs y Lines) |
| `npm run lint` | ESLint sobre todo el proyecto |
| `npm run cy:open` | Cypress en modo interactivo (requiere `npm start` en otra terminal) |
| `npm run cy:run` | Cypress en consola (requiere `npm start` en otra terminal) |

El reporte HTML de cobertura queda en `coverage/lcov-report/index.html`.

## Imágenes
Van en `public/images` con estos nombres (lista completa en `public/images/LEEME.txt`):
`demonfit_desktop.png`, `demonfit_movile.png`, `hero_desktop.png`, `hero_movile.png`, `cardio_fitness.png`, `fuerza_total.png`, `estiramiento_avanzado.png`, `hiit_express.png`.

Las imágenes ya vienen incluidas y optimizadas (unos 3 MB en total; tamaños recomendados en `LEEME.txt`). Al reemplazarlas conviene reducirlas igual: una foto de 2 MB por miniatura hace lenta la carga.

Las imágenes de los productos van en `public/images/productos` (ver `LEEME.txt`; los productos se definen en `src/data/products.js`).

Las imágenes de los ejercicios van en `public/images/ejercicios`, con el nombre del ejercicio en minúsculas, sin tildes y con `_` en lugar de espacios (por ejemplo `postura_del_nino.png`).

## Personalización
| Qué cambiar | Dónde |
|---|---|
| Nombre y eslogan de la app | `.env` (`REACT_APP_APP_NAME`, `REACT_APP_APP_TAGLINE`). Reiniciar `npm start` |
| Dirección, teléfono y correo del footer | `.env` (`REACT_APP_CONTACT_ADDRESS`, `REACT_APP_CONTACT_PHONE`, `REACT_APP_CONTACT_EMAIL`). Reiniciar `npm start` |
| Enlaces del footer (simulados) | `src/data/footer.js` |
| Logos, banners e imágenes por categoría y por ejercicio | Reemplazar los archivos de `public/images` (las rutas están en `src/config/appConfig.js`) |
| Paleta, fuente, radios, espaciados y medidas | `src/styles/theme.css` (único lugar con valores de diseño) |
| Breakpoint móvil | `MOBILE_MEDIA_QUERY` en `src/config/appConfig.js` y `@media` en `src/App.css` (deben coincidir) |
| Endpoints, secciones de la navegación, duración del aviso | `src/config/appConfig.js` |
| Notificaciones de ejemplo | `src/data/notifications.js` |
| Productos de la tienda (nombre y precio) | `src/data/products.js` |
