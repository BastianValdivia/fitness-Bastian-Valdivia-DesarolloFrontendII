// Configuración central de la app: ningún otro archivo debería repetir estos valores.

// El nombre y el eslogan se definen en el archivo ".env" (con valores por defecto de respaldo).
export const APP_NAME = process.env.REACT_APP_APP_NAME || 'DemonFit';
export const APP_TAGLINE = process.env.REACT_APP_APP_TAGLINE || 'Entrená. Mejorá. Superate.';

export const MOBILE_MEDIA_QUERY = '(max-width: 800px)';

// Datos de contacto del footer: se definen en ".env"
export const CONTACT = {
  address: process.env.REACT_APP_CONTACT_ADDRESS || 'El Salvador - Chile',
  phone: process.env.REACT_APP_CONTACT_PHONE || '+54 9 5636990855',
  email: process.env.REACT_APP_CONTACT_EMAIL || 'demonfit_contacto@demonfit.com',
};

export const API_ENDPOINTS = {
  workouts: '/api/workouts',
  graphql: '/graphql',
};

// Las imágenes viven en "public/images" y se sirven tal cual.
const IMAGES_PATH = `${process.env.PUBLIC_URL}/images`;

export const IMAGES = {
  logoDesktop: `${IMAGES_PATH}/demonfit_desktop.png`,
  logoMobile: `${IMAGES_PATH}/demonfit_movile.png`,
  heroDesktop: `${IMAGES_PATH}/hero_desktop.png`,
  heroMobile: `${IMAGES_PATH}/hero_movile.png`,
};

// Carpeta de las imágenes de los ejercicios. El nombre de cada archivo sale del nombre del ejercicio
// (ver toFileName en "src/utils/format.js"): "Postura del niño" -> "postura_del_nino.png".
export const EXERCISE_IMAGES_PATH = `${IMAGES_PATH}/ejercicios`;

// Imagen de cada categoría (tarjetas de la lista y encabezado del detalle).
export const CATEGORY_IMAGES = {
  cardio: `${IMAGES_PATH}/cardio_fitness.png`,
  fuerza: `${IMAGES_PATH}/fuerza_total.png`,
  flexibilidad: `${IMAGES_PATH}/estiramiento_avanzado.png`,
  hiit: `${IMAGES_PATH}/hiit_express.png`,
};

// Carpeta de las imágenes de los productos (mismo criterio de nombres que los ejercicios):
// "Shaker DemonFit 750ml" -> "shaker_demonfit_750ml.png".
export const PRODUCT_IMAGES_PATH = `${IMAGES_PATH}/productos`;

// Secciones de la navegación. Inicio y Mis Rutinas existen; el resto muestra un aviso de "próximamente".
// "desktopOnly" oculta la sección en la barra inferior del móvil.
export const NAV_ITEMS = [
  { id: 'inicio', label: 'Inicio', available: true },
  { id: 'mis-rutinas', label: 'Mis Rutinas', available: true },
  { id: 'favoritos', label: 'Favoritos', available: false },
  { id: 'tienda', label: 'Tienda', available: false, desktopOnly: true },
  { id: 'ajustes', label: 'Ajustes', available: false },
];

// Tiempo que queda visible el aviso de "próximamente" (milisegundos).
export const NOTICE_DURATION_MS = 3000;
