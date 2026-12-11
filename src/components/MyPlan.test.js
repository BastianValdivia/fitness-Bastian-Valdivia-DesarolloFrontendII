import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MyPlan from './MyPlan';

const buildLog = (overrides = {}) => ({
  listedIds: [],
  completedCount: 0,
  getStatus: () => null,
  ...overrides,
});

describe('MyPlan', () => {
  it('invita a elegir un entrenamiento cuando todavía no hay nada guardado', async () => {
    const onBrowse = jest.fn();
    render(<MyPlan log={buildLog()} onSelect={() => {}} onBrowse={onBrowse} />);

    expect(screen.getByTestId('my-plan-empty')).toHaveTextContent('Todavía no guardaste ningún entrenamiento');

    await userEvent.click(screen.getByTestId('my-plan-browse'));

    expect(onBrowse).toHaveBeenCalledTimes(1);
  });

  it('muestra solo los entrenamientos guardados, con su avance', async () => {
    const log = buildLog({
      listedIds: ['1', '2'],
      completedCount: 1,
      getStatus: (id) => (id === '1' ? 'done' : 'plan'),
    });
    render(<MyPlan log={log} onSelect={() => {}} onBrowse={() => {}} />);

    expect(await screen.findByText('Cardio Fitness')).toBeInTheDocument();
    expect(screen.getByText('Fuerza Total')).toBeInTheDocument();
    expect(screen.queryByText('HIIT Express')).not.toBeInTheDocument();
    expect(screen.getByTestId('my-plan-progress')).toHaveTextContent('1 de 2 completados');
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '1');
    expect(screen.getByTestId('workout-status-1')).toHaveTextContent('Hecho');
    expect(screen.getByTestId('workout-status-2')).toHaveTextContent('En mi plan');
  });

  it('abre el detalle al elegir un entrenamiento', async () => {
    const onSelect = jest.fn();
    const log = buildLog({ listedIds: ['2'], getStatus: () => 'plan' });
    render(<MyPlan log={log} onSelect={onSelect} onBrowse={() => {}} />);

    await userEvent.click(await screen.findByRole('button', { name: /Fuerza Total/ }));

    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: '2', title: 'Fuerza Total' }));
  });
});
