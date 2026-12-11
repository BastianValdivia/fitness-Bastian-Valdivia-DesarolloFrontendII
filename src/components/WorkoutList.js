import { useEffect, useState } from 'react';
import { getWorkouts } from '../services/workoutsApi';
import WorkoutCard from './WorkoutCard';

// Lista de entrenamientos.
// Con workoutIds muestra solo esos (para "Mis Rutinas"). Con showHeader en false omite el título.
// La función getStatus indica si cada entrenamiento está hecho o en el plan del usuario.
function WorkoutList({ onSelect, workoutIds, getStatus, showHeader = true }) {
  const [workouts, setWorkouts] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;

    getWorkouts()
      .then((data) => {
        if (active) {
          setWorkouts(data);
          setStatus('success');
        }
      })
      .catch(() => {
        if (active) {
          setStatus('error');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleWorkouts = workoutIds
    ? workouts.filter((workout) => workoutIds.includes(workout.id))
    : workouts;

  return (
    <div className="workouts">
      {showHeader && (
        <>
          <h2 className="section-title">Entrenamientos disponibles</h2>
          <p className="section-subtitle">Elegí tu rutina favorita y empezá a entrenar</p>
        </>
      )}

      {status === 'loading' && <p role="status">Cargando entrenamientos...</p>}

      {status === 'error' && (
        <p role="alert" className="message message--error" data-testid="list-error">
          No pudimos cargar los entrenamientos. Intentá de nuevo más tarde.
        </p>
      )}

      {status === 'success' && visibleWorkouts.length === 0 && (
        <p className="message">Todavía no hay entrenamientos disponibles.</p>
      )}

      {status === 'success' && visibleWorkouts.length > 0 && (
        <ul className="workout-list" data-testid="workout-list">
          {visibleWorkouts.map((workout) => (
            <li key={workout.id}>
              <WorkoutCard
                workout={workout}
                onSelect={onSelect}
                status={getStatus ? getStatus(workout.id) : null}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default WorkoutList;
