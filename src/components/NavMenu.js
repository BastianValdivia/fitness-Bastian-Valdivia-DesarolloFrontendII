import { NAV_ITEMS } from '../config/appConfig';
import { comingSoonMessage } from '../utils/format';
import { BagIcon, ChartIcon, GearIcon, HomeIcon, StarIcon } from './Icons';

const NAV_ICONS = {
  inicio: HomeIcon,
  'mis-rutinas': ChartIcon,
  favoritos: StarIcon,
  tienda: BagIcon,
  ajustes: GearIcon,
};

// Navegación principal: barra lateral en escritorio y barra inferior en móvil (ver App.css).
// Las secciones que existen llaman a onNavigate(id); las que todavía no, a onUnavailable (el aviso lo muestra App).
function NavMenu({ activeId, onNavigate, onUnavailable }) {
  const handleClick = (item) => {
    if (item.available) {
      onNavigate(item.id);
    } else {
      onUnavailable(comingSoonMessage(item.label));
    }
  };

  return (
    <nav className="nav" aria-label="Navegación principal">
      <ul className="nav__list">
        {NAV_ITEMS.map((item) => {
          const Icon = NAV_ICONS[item.id] || HomeIcon;

          return (
            <li key={item.id} className={item.desktopOnly ? 'nav__li--desktop-only' : undefined}>
              <button
                type="button"
                className={`nav__item${item.id === activeId ? ' nav__item--active' : ''}`}
                aria-current={item.id === activeId ? 'page' : undefined}
                data-testid={`nav-${item.id}`}
                onClick={() => handleClick(item)}
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default NavMenu;
