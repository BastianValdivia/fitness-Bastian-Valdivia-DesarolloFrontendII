import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest } from 'msw';
import { API_ENDPOINTS } from '../config/appConfig';
import { server } from '../mocks/server';
import WorkoutList from './WorkoutList';

describe('WorkoutList', () => {
  it('muestra el estado de carga mientras espera la respuesta', () => {
    render(<WorkoutList onSelect={() => {}} />);

    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos');
  });

  it('lista los entrenamientos devueltos por la API', async () => {
    render(<WorkoutList onSelect={() => {}} />);

    expect(await screen.findByText('Cardio Fitness')).toBeInTheDocument();
    expect(screen.getByText('Fuerza Total')).toBeInTheDocument();
    expect(screen.getByText('Flexibilidad Avanzada')).toBeInTheDocument();
    expect(screen.getByText('HIIT Express')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  });

  it('muestra un mensaje de error cuando la API falla', async () => {
    server.use(rest.get(API_ENDPOINTS.workouts, (req, res, ctx) => res(ctx.status(500))));
    render(<WorkoutList onSelect={() => {}} />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos cargar los entrenamientos'
    );
  });

  it('muestra un mensaje cuando no hay entrenamientos', async () => {
    server.use(rest.get(API_ENDPOINTS.workouts, (req, res, ctx) => res(ctx.json([]))));
    render(<WorkoutList onSelect={() => {}} />);

    expect(await screen.findByText(/Todavía no hay entrenamientos/)).toBeInTheDocument();
  });

  it('llama a onSelect con el entrenamiento elegido', async () => {
    const onSelect = jest.fn();
    render(<WorkoutList onSelect={onSelect} />);

    await userEvent.click(await screen.findByRole('button', { name: /Fuerza Total/ }));

    expect(onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ id: '2', title: 'Fuerza Total', category: 'fuerza' })
    );
  });

  it('muestra solo los entrenamientos indicados en workoutIds', async () => {
    render(<WorkoutList onSelect={() => {}} workoutIds={['2', '4']} />);

    expect(await screen.findByText('Fuerza Total')).toBeInTheDocument();
    expect(screen.getByText('HIIT Express')).toBeInTheDocument();
    expect(screen.queryByText('Cardio Fitness')).not.toBeInTheDocument();
  });

  it('muestra la marca de estado que indica getStatus', async () => {
    render(<WorkoutList onSelect={() => {}} getStatus={(id) => (id === '1' ? 'done' : null)} />);

    expect(await screen.findByTestId('workout-status-1')).toHaveTextContent('Hecho');
    expect(screen.queryByTestId('workout-status-2')).not.toBeInTheDocument();
  });

  it('puede ocultar el título de la sección', async () => {
    render(<WorkoutList onSelect={() => {}} showHeader={false} />);

    await screen.findByText('Cardio Fitness');

    expect(screen.queryByRole('heading', { name: 'Entrenamientos disponibles' })).not.toBeInTheDocument();
  });
});
