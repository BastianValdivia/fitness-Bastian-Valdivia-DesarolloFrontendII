import {
  comingSoonMessage,
  formatExercise,
  formatPrice,
  getCategoryLabel,
  toFileName,
} from './format';

describe('getCategoryLabel', () => {
  it('devuelve la etiqueta legible de una categoría conocida', () => {
    expect(getCategoryLabel('cardio')).toBe('Cardio');
    expect(getCategoryLabel('hiit')).toBe('HIIT');
  });

  it('devuelve la misma categoría si no la conoce', () => {
    expect(getCategoryLabel('yoga')).toBe('yoga');
  });
});

describe('formatExercise', () => {
  it('muestra series y repeticiones cuando el ejercicio tiene repeticiones', () => {
    expect(formatExercise({ sets: 3, reps: 15, durationSeconds: null })).toBe(
      '3 series • 15 repeticiones'
    );
  });

  it('muestra series y segundos cuando el ejercicio es por tiempo', () => {
    expect(formatExercise({ sets: 3, reps: null, durationSeconds: 45 })).toBe(
      '3 series • 45 segundos'
    );
  });

  it('usa el singular cuando hay una sola serie', () => {
    expect(formatExercise({ sets: 1, reps: 10, durationSeconds: null })).toBe(
      '1 serie • 10 repeticiones'
    );
  });

  it('muestra solo las series cuando no hay repeticiones ni duración', () => {
    expect(formatExercise({ sets: 2, reps: null, durationSeconds: null })).toBe('2 series');
  });
});

describe('toFileName', () => {
  it('pasa a minúsculas y reemplaza los espacios por guiones bajos', () => {
    expect(toFileName('Jumping Jacks')).toBe('jumping_jacks');
  });

  it('quita tildes y la eñe', () => {
    expect(toFileName('Postura del niño')).toBe('postura_del_nino');
    expect(toFileName('Plancha dinámica')).toBe('plancha_dinamica');
  });

  it('elimina símbolos y espacios sobrantes', () => {
    expect(toFileName('  Burpees (avanzado)! ')).toBe('burpees_avanzado');
  });
});

describe('formatPrice', () => {
  it('agrega el signo $ y el punto de miles', () => {
    expect(formatPrice(49990)).toBe('$49.990');
    expect(formatPrice(1990)).toBe('$1.990');
    expect(formatPrice(1250000)).toBe('$1.250.000');
  });

  it('no agrega separador a los números chicos', () => {
    expect(formatPrice(990)).toBe('$990');
  });
});

describe('comingSoonMessage', () => {
  it('arma el aviso con el nombre de la sección', () => {
    expect(comingSoonMessage('Favoritos')).toBe('Favoritos estará disponible próximamente.');
  });
});
