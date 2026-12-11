import { useEffect, useState } from 'react';
import { getWorkoutDetail } from '../services/workoutsApi';
import { CATEGORY_IMAGES, EXERCISE_IMAGES_PATH } from '../config/appConfig';
import { formatExercise, getCategoryLabel, toFileName } from '../utils/format';
import MediaImage from './MediaImage';
import { ArrowLeftIcon, CategoryIcon, ClockIcon, FlameIcon } from './Icons';

// Detalle de un entrenamiento. Los hijos (por ejemplo los botones de acción) van debajo del encabezado.
function WorkoutDetail({ workout, onBack, children }) {
  const [detail, setDetail] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let active = true;

    setStatus('loading');
    setDetail(null);

    getWorkoutDetail(workout.id)
      .then((data) => {
        if (active) {
          setDetail(data);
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
  }, [workout.id]);

  return (
    <article className="detail" data-testid="workout-detail">
      <button type="button" className="detail__back" onClick={onBack} data-testid="back-button">
        <ArrowLeftIcon />
        Volver a la lista
      </button>

      <div className="detail__header">
        <MediaImage src={CATEGORY_IMAGES[workout.category]} className="media detail__media" />
        <div className="detail__heading">
          <h2 className="detail__title">{workout.title}</h2>
          <div className="detail__chips">
            <span className="badge">
              <CategoryIcon category={workout.category} />
              {getCategoryLabel(workout.category)}
            </span>
            <span className="chip">
              <ClockIcon />
              {workout.duration} min
            </span>
            {detail && (
              <span className="chip chip--calories" data-testid="calories">
                <FlameIcon />
                {detail.calories} kcal
              </span>
            )}
          </div>
        </div>
      </div>

      {children}

      {status === 'loading' && (
        <p role="status" className="message">
          Cargando detalle...
        </p>
      )}

      {status === 'error' && (
        <p role="alert" className="message message--error" data-testid="detail-error">
          No pudimos cargar el detalle del entrenamiento. Volvé a la lista e intentá de nuevo.
        </p>
      )}

      {status === 'success' && (
        <>
          <p className="detail__description">{detail.description}</p>
          <h3 className="detail__subtitle">Ejercicios</h3>
          <ul className="exercise-list">
            {detail.exercises.map((exercise) => (
              <li key={exercise.name} className="exercise" data-testid="exercise-item">
                <MediaImage
                  src={`${EXERCISE_IMAGES_PATH}/${toFileName(exercise.name)}.png`}
                  className="media exercise__media"
                />
                <span className="exercise__text">
                  <span className="exercise__name">{exercise.name}</span>
                  <span className="exercise__info">{formatExercise(exercise)}</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </article>
  );
}

export default WorkoutDetail;
