import { useCallback, useEffect, useState } from 'react';

export const STORAGE_KEY = 'demonfit:workout-log';

const EMPTY_LOG = { plan: [], completed: {} };

// Lee el registro guardado. Si no hay nada o el contenido está dañado, empieza vacío.
function readLog() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    return {
      plan: Array.isArray(saved?.plan) ? saved.plan : [],
      completed: saved?.completed && typeof saved.completed === 'object' ? saved.completed : {},
    };
  } catch {
    return EMPTY_LOG;
  }
}

// Registro del usuario: entrenamientos guardados en su plan y entrenamientos completados (con fecha).
// Se guarda en el navegador (localStorage); si el guardado falla, la app sigue funcionando en memoria.
export function useWorkoutLog() {
  const [log, setLog] = useState(readLog);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
    } catch {
      // Sin almacenamiento disponible: el registro dura solo mientras la página está abierta.
    }
  }, [log]);

  const isInPlan = useCallback((id) => log.plan.includes(id), [log]);
  const isCompleted = useCallback((id) => Boolean(log.completed[id]), [log]);

  // Estado de un entrenamiento para mostrar en su tarjeta: "done", "plan" o null.
  const getStatus = useCallback(
    (id) => {
      if (isCompleted(id)) {
        return 'done';
      }
      return isInPlan(id) ? 'plan' : null;
    },
    [isCompleted, isInPlan]
  );

  const togglePlan = useCallback((id) => {
    setLog((current) => ({
      ...current,
      plan: current.plan.includes(id)
        ? current.plan.filter((planId) => planId !== id)
        : [...current.plan, id],
    }));
  }, []);

  const toggleCompleted = useCallback((id) => {
    setLog((current) => {
      const { [id]: removed, ...rest } = current.completed;
      return {
        ...current,
        completed: removed ? rest : { ...rest, [id]: new Date().toISOString() },
      };
    });
  }, []);

  // Todo lo que aparece en "Mis Rutinas": primero el plan y después lo completado fuera del plan.
  const completedIds = Object.keys(log.completed);
  const listedIds = [...log.plan, ...completedIds.filter((id) => !log.plan.includes(id))];

  return {
    listedIds,
    completedCount: completedIds.length,
    isInPlan,
    isCompleted,
    getStatus,
    togglePlan,
    toggleCompleted,
  };
}
