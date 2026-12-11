import '@testing-library/jest-dom';
import { server } from './mocks/server';

// Jsdom no implementa el desplazamiento (de la ventana ni de los elementos): se reemplaza por funciones vacías.
window.scrollTo = () => {};
Element.prototype.scrollBy = () => {};

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  window.localStorage.clear();
});
afterAll(() => server.close());
