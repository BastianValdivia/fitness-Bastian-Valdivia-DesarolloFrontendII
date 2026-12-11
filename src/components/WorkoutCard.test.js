import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WorkoutCard from './WorkoutCard';

const workout = { id: '1', title: 'Cardio Fitness', duration: 20, category: 'cardio' };

describe('WorkoutCard', () => {
  it('muestra título, categoría y duración', () => {
    render(<WorkoutCard workout={workout} onSelect={() => {}} />);

    expect(screen.getByText('Cardio Fitness')).toBeInTheDocument();
    expect(screen.getByText('Cardio')).toBeInTheDocument();
    expect(screen.getByText('20 min')).toBeInTheDocument();
  });

  it('llama a onSelect con el entrenamiento al hacer clic', async () => {
    const onSelect = jest.fn();
    render(<WorkoutCard workout={workout} onSelect={onSelect} />);

    await userEvent.click(screen.getByRole('button', { name: /Cardio Fitness/ }));

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(workout);
  });

  it('muestra la marca "Hecho" o "En mi plan" según el estado', () => {
    const { rerender } = render(<WorkoutCard workout={workout} onSelect={() => {}} status="done" />);
    expect(screen.getByTestId('workout-status-1')).toHaveTextContent('Hecho');

    rerender(<WorkoutCard workout={workout} onSelect={() => {}} status="plan" />);
    expect(screen.getByTestId('workout-status-1')).toHaveTextContent('En mi plan');

    rerender(<WorkoutCard workout={workout} onSelect={() => {}} status={null} />);
    expect(screen.queryByTestId('workout-status-1')).not.toBeInTheDocument();
  });

  it('muestra la imagen de la categoría', () => {
    render(<WorkoutCard workout={workout} onSelect={() => {}} />);

    expect(screen.getByTestId('media-image')).toHaveAttribute(
      'src',
      expect.stringContaining('/images/cardio_fitness.png')
    );
  });

  it('no muestra imagen y usa el nombre original si la categoría es desconocida con su nombre original', () => {
    render(<WorkoutCard workout={{ ...workout, category: 'yoga' }} onSelect={() => {}} />);

    expect(screen.getByText('yoga')).toBeInTheDocument();
    expect(screen.queryByTestId('media-image')).not.toBeInTheDocument();
  });
});
