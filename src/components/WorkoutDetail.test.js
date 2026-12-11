import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql } from 'msw';
import { server } from '../mocks/server';
import WorkoutDetail from './WorkoutDetail';

const cardio = { id: '1', title: 'Cardio Fitness', duration: 20, category: 'cardio' };
const fuerza = { id: '2', title: 'Fuerza Total', duration: 30, category: 'fuerza' };

describe('WorkoutDetail', () => {
  it('muestra los datos del listado y el estado de carga inicial', () => {
    render(<WorkoutDetail workout={cardio} onBack={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Cardio Fitness' })).toBeInTheDocument();
    expect(screen.getByText('20 min')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Cargando detalle');
  });

  it('muestra ejercicios, series, segundos y calorías', async () => {
    render(<WorkoutDetail workout={cardio} onBack={() => {}} />);

    expect(await screen.findByText('Rodillas arriba')).toBeInTheDocument();
    expect(screen.getByText('Jumping Jacks')).toBeInTheDocument();
    expect(screen.getByText('Escaladores')).toBeInTheDocument();
    expect(screen.getAllByText('3 series • 45 segundos')).toHaveLength(3);
    expect(screen.getByText('220 kcal')).toBeInTheDocument();
  });

  it('muestra las repeticiones cuando el ejercicio las tiene', async () => {
    render(<WorkoutDetail workout={fuerza} onBack={() => {}} />);

    expect(await screen.findByText('Sentadillas')).toBeInTheDocument();
    expect(screen.getByText('3 series • 15 repeticiones')).toBeInTheDocument();
    expect(screen.getByText('300 kcal')).toBeInTheDocument();
  });

  it('muestra una imagen por ejercicio con el nombre de archivo esperado', async () => {
    render(<WorkoutDetail workout={fuerza} onBack={() => {}} />);
    await screen.findByText('Sentadillas');

    const sources = screen
      .getAllByTestId('media-image')
      .map((image) => image.getAttribute('src'));

    expect(sources).toEqual([
      '/images/fuerza_total.png',
      '/images/ejercicios/sentadillas.png',
      '/images/ejercicios/flexiones.png',
      '/images/ejercicios/zancadas.png',
    ]);
  });

  it('muestra un mensaje de error cuando la consulta GraphQL falla', async () => {
    server.use(
      graphql.query('WorkoutDetail', (req, res, ctx) =>
        res(ctx.errors([{ message: 'Error interno' }]))
      )
    );
    render(<WorkoutDetail workout={cardio} onBack={() => {}} />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos cargar el detalle del entrenamiento'
    );
    expect(screen.queryByTestId('calories')).not.toBeInTheDocument();
  });

  it('llama a onBack al presionar el botón de volver', async () => {
    const onBack = jest.fn();
    render(<WorkoutDetail workout={cardio} onBack={onBack} />);
    await screen.findByText('Rodillas arriba');

    await userEvent.click(screen.getByRole('button', { name: 'Volver a la lista' }));

    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('carga el nuevo detalle cuando cambia el entrenamiento', async () => {
    const { rerender } = render(<WorkoutDetail workout={cardio} onBack={() => {}} />);
    await screen.findByText('Rodillas arriba');

    rerender(<WorkoutDetail workout={fuerza} onBack={() => {}} />);

    expect(await screen.findByText('Sentadillas')).toBeInTheDocument();
    expect(screen.queryByText('Rodillas arriba')).not.toBeInTheDocument();
  });

  it('muestra debajo del encabezado lo que reciba como hijos', async () => {
    render(
      <WorkoutDetail workout={fuerza} onBack={() => {}}>
        <button type="button">Acción de prueba</button>
      </WorkoutDetail>
    );
    await screen.findByText('Sentadillas');

    expect(screen.getByRole('button', { name: 'Acción de prueba' })).toBeInTheDocument();
  });
});
