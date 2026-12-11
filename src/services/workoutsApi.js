import { API_ENDPOINTS } from '../config/appConfig';

const WORKOUT_DETAIL_QUERY = `
  query WorkoutDetail($id: ID!) {
    workout(id: $id) {
      id
      description
      calories
      exercises {
        name
        sets
        reps
        durationSeconds
      }
    }
  }
`;

// REST: lista de entrenamientos (id, title, duration, category).
export async function getWorkouts() {
  const response = await fetch(API_ENDPOINTS.workouts);

  if (!response.ok) {
    throw new Error(`Error al obtener los entrenamientos (${response.status})`);
  }
  return response.json();
}

// GraphQL: detalle de un entrenamiento (ejercicios, repeticiones y calorías).
export async function getWorkoutDetail(id) {
  const response = await fetch(API_ENDPOINTS.graphql, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: WORKOUT_DETAIL_QUERY, variables: { id } }),
  });

  if (!response.ok) {
    throw new Error(`Error al obtener el detalle (${response.status})`);
  }

  const { data, errors } = await response.json();

  if ((errors && errors.length > 0) || !data || !data.workout) {
    throw new Error('El detalle del entrenamiento no está disponible');
  }
  return data.workout;
}
