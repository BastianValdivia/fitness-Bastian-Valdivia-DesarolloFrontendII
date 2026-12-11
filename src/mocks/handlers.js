import { graphql, rest } from 'msw';
import { API_ENDPOINTS } from '../config/appConfig';
import db from './db.json';

export const handlers = [
  // REST: lista de entrenamientos.
  rest.get(API_ENDPOINTS.workouts, (req, res, ctx) => res(ctx.status(200), ctx.json(db.workouts))),

  // GraphQL: detalle de un entrenamiento.
  graphql.query('WorkoutDetail', (req, res, ctx) => {
    const workout = db.details[req.variables.id];

    if (!workout) {
      return res(ctx.errors([{ message: 'Entrenamiento no encontrado' }]));
    }
    return res(ctx.data({ workout }));
  }),
];
