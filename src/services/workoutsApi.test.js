import { graphql, rest } from 'msw';
import { API_ENDPOINTS } from '../config/appConfig';
import { server } from '../mocks/server';
import { getWorkoutDetail, getWorkouts } from './workoutsApi';

describe('getWorkouts (REST)', () => {
  it('devuelve la lista de entrenamientos', async () => {
    const workouts = await getWorkouts();

    expect(workouts).toHaveLength(4);
    expect(workouts[0]).toEqual({
      id: '1',
      title: 'Cardio Fitness',
      duration: 20,
      category: 'cardio',
    });
  });

  it('lanza un error cuando la API responde con error', async () => {
    server.use(rest.get(API_ENDPOINTS.workouts, (req, res, ctx) => res(ctx.status(500))));

    await expect(getWorkouts()).rejects.toThrow('500');
  });

  it('lanza un error cuando falla la red', async () => {
    // MSW registra en consola el error de red simulado: se silencia para no ensuciar la salida.
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    server.use(rest.get(API_ENDPOINTS.workouts, (req, res) => res.networkError('Sin conexión')));

    await expect(getWorkouts()).rejects.toThrow();

    consoleSpy.mockRestore();
  });
});

describe('getWorkoutDetail (GraphQL)', () => {
  it('devuelve ejercicios y calorías del entrenamiento', async () => {
    const detail = await getWorkoutDetail('2');

    expect(detail.calories).toBe(300);
    expect(detail.exercises).toHaveLength(3);
    expect(detail.exercises[0]).toMatchObject({ name: 'Sentadillas', sets: 3, reps: 15 });
  });

  it('lanza un error cuando el entrenamiento no existe', async () => {
    await expect(getWorkoutDetail('999')).rejects.toThrow('no está disponible');
  });

  it('lanza un error cuando la respuesta no trae datos', async () => {
    server.use(graphql.query('WorkoutDetail', (req, res, ctx) => res(ctx.data({ workout: null }))));

    await expect(getWorkoutDetail('1')).rejects.toThrow('no está disponible');
  });

  it('lanza un error cuando el servidor responde con error HTTP', async () => {
    server.use(graphql.query('WorkoutDetail', (req, res, ctx) => res(ctx.status(500))));

    await expect(getWorkoutDetail('1')).rejects.toThrow('500');
  });
});
