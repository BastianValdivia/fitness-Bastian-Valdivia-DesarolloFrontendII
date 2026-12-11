import { useState } from 'react';
import { SAMPLE_NOTIFICATIONS } from '../data/notifications';
import { BellIcon } from './Icons';

// Campana con notificaciones de ejemplo. Al abrirla por primera vez se marcan como leídas.
function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const toggle = () => {
    setIsOpen((open) => !open);
    setHasUnread(false);
  };

  return (
    <div className="notifications">
      <button
        type="button"
        className="icon-button"
        aria-label="Notificaciones"
        aria-expanded={isOpen}
        aria-controls="notifications-panel"
        data-testid="notifications-button"
        onClick={toggle}
      >
        <BellIcon />
        {hasUnread && <span className="notifications__dot" data-testid="notifications-dot" />}
      </button>

      {isOpen && (
        <div id="notifications-panel" className="notifications__panel" data-testid="notifications-panel">
          <h2 className="notifications__title">Notificaciones</h2>
          <ul className="notifications__list">
            {SAMPLE_NOTIFICATIONS.map((notification) => (
              <li key={notification.id} className="notifications__item">
                <strong>{notification.title}</strong>
                <span>{notification.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;
