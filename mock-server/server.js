/* Servidor mock para desarrollo: API REST (/api/workouts) y API GraphQL (/graphql). */
const http = require('http');
const { buildSchema, graphql } = require('graphql');
const db = require('../src/mocks/db.json');

const PORT = process.env.PORT || 4000;

const schema = buildSchema(`
  type Exercise {
    name: String!
    sets: Int!
    reps: Int
    durationSeconds: Int
  }

  type WorkoutDetail {
    id: ID!
    description: String!
    calories: Int!
    exercises: [Exercise!]!
  }

  type Query {
    workout(id: ID!): WorkoutDetail
  }
`);

const rootValue = {
  workout: ({ id }) => db.details[id] || null,
};

function sendJson(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => resolve(raw));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, {});
  }

  if (req.method === 'GET' && req.url === '/api/workouts') {
    return sendJson(res, 200, db.workouts);
  }

  if (req.method === 'POST' && req.url === '/graphql') {
    try {
      const { query, variables } = JSON.parse(await readBody(req));
      const result = await graphql({ schema, source: query, rootValue, variableValues: variables });
      return sendJson(res, 200, result);
    } catch (error) {
      return sendJson(res, 400, { errors: [{ message: 'Solicitud GraphQL inválida' }] });
    }
  }

  return sendJson(res, 404, { message: 'No encontrado' });
});

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Servidor mock en http://localhost:${PORT} (REST: /api/workouts, GraphQL: /graphql)`);
});
