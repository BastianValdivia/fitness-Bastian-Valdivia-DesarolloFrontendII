const CATEGORY_LABELS = {
  cardio: 'Cardio',
  fuerza: 'Fuerza',
  flexibilidad: 'Flexibilidad',
  hiit: 'HIIT',
};

export function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] || category;
}

// Convierte un texto en nombre de archivo: minúsculas, sin tildes y con "_" en lugar de espacios.
// Ejemplo: "Postura del niño" -> "postura_del_nino".
export function toFileName(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

// Precio con punto como separador de miles: 49990 -> "$49.990".
export function formatPrice(value) {
  return `$${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

// Mensaje para las secciones que todavía no existen: "Favoritos estará disponible próximamente."
export function comingSoonMessage(subject) {
  return `${subject} estará disponible próximamente.`;
}

export function formatExercise({ sets, reps, durationSeconds }) {
  const setsText = `${sets} ${sets === 1 ? 'serie' : 'series'}`;

  if (reps) {
    return `${setsText} • ${reps} repeticiones`;
  }
  if (durationSeconds) {
    return `${setsText} • ${durationSeconds} segundos`;
  }
  return setsText;
}
