import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WorkoutActions from './WorkoutActions';

function renderActions(props = {}) {
  const handlers = { onTogglePlan: jest.fn(), onToggleCompleted: jest.fn() };
  render(<WorkoutActions inPlan={false} completed={false} {...handlers} {...props} />);
  return handlers;
}

describe('WorkoutActions', () => {
  it('ofrece guardar en el plan y marcar como hecho cuando no hay nada guardado', () => {
    renderActions();

    expect(screen.getByRole('button', { name: 'Guardar en mi plan' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Marcar como hecho' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('muestra los botones activados si el entrenamiento está en el plan y hecho', () => {
    renderActions({ inPlan: true, completed: true });

    expect(screen.getByRole('button', { name: 'En mi plan' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Hecho' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('llama a cada acción al presionar su botón', async () => {
    const { onTogglePlan, onToggleCompleted } = renderActions();

    await userEvent.click(screen.getByTestId('plan-button'));
    await userEvent.click(screen.getByTestId('done-button'));

    expect(onTogglePlan).toHaveBeenCalledTimes(1);
    expect(onToggleCompleted).toHaveBeenCalledTimes(1);
  });
});
