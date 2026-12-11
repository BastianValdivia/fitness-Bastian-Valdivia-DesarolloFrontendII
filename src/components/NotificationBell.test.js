import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NotificationBell from './NotificationBell';
import { SAMPLE_NOTIFICATIONS } from '../data/notifications';

describe('NotificationBell', () => {
  it('empieza cerrada y con el indicador de notificaciones nuevas', () => {
    render(<NotificationBell />);

    expect(screen.getByRole('button', { name: 'Notificaciones' })).toHaveAttribute(
      'aria-expanded',
      'false'
    );
    expect(screen.getByTestId('notifications-dot')).toBeInTheDocument();
    expect(screen.queryByTestId('notifications-panel')).not.toBeInTheDocument();
  });

  it('abre el panel con las notificaciones de ejemplo y quita el indicador', async () => {
    render(<NotificationBell />);

    await userEvent.click(screen.getByRole('button', { name: 'Notificaciones' }));

    expect(screen.getByTestId('notifications-panel')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(SAMPLE_NOTIFICATIONS.length);
    expect(screen.getByText(SAMPLE_NOTIFICATIONS[0].title)).toBeInTheDocument();
    expect(screen.queryByTestId('notifications-dot')).not.toBeInTheDocument();
  });

  it('cierra el panel al presionar de nuevo la campana', async () => {
    render(<NotificationBell />);
    const bell = screen.getByRole('button', { name: 'Notificaciones' });

    await userEvent.click(bell);
    await userEvent.click(bell);

    expect(screen.queryByTestId('notifications-panel')).not.toBeInTheDocument();
    expect(bell).toHaveAttribute('aria-expanded', 'false');
  });
});
