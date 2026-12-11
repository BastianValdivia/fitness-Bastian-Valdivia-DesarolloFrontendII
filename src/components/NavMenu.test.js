import { fireEvent, render, screen, within } from '@testing-library/react';
import NavMenu from './NavMenu';

function renderNav(props = {}) {
  const handlers = { onNavigate: jest.fn(), onUnavailable: jest.fn() };
  render(<NavMenu activeId="inicio" {...handlers} {...props} />);
  return handlers;
}

describe('NavMenu', () => {
  it('muestra las cinco secciones con la activa marcada como actual', () => {
    renderNav();

    expect(screen.getAllByRole('button')).toHaveLength(5);
    expect(screen.getByRole('button', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Mis Rutinas' })).not.toHaveAttribute('aria-current');
  });

  it('marca como actual la sección que recibe en activeId', () => {
    renderNav({ activeId: 'mis-rutinas' });

    expect(screen.getByRole('button', { name: 'Mis Rutinas' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Inicio' })).not.toHaveAttribute('aria-current');
  });

  it('llama a onNavigate con el id de las secciones que existen', () => {
    const { onNavigate, onUnavailable } = renderNav();

    fireEvent.click(screen.getByRole('button', { name: 'Mis Rutinas' }));
    fireEvent.click(screen.getByRole('button', { name: 'Inicio' }));

    expect(onNavigate).toHaveBeenNthCalledWith(1, 'mis-rutinas');
    expect(onNavigate).toHaveBeenNthCalledWith(2, 'inicio');
    expect(onUnavailable).not.toHaveBeenCalled();
  });

  it('avisa que la sección estará disponible próximamente', () => {
    const { onNavigate, onUnavailable } = renderNav();

    fireEvent.click(screen.getByRole('button', { name: 'Favoritos' }));

    expect(onUnavailable).toHaveBeenCalledWith('Favoritos estará disponible próximamente.');
    expect(onNavigate).not.toHaveBeenCalled();
  });

  it('marca solo la tienda para que no aparezca en la barra inferior del móvil', () => {
    renderNav();

    const desktopOnly = screen
      .getAllByRole('listitem')
      .filter((item) => item.classList.contains('nav__li--desktop-only'));

    expect(desktopOnly).toHaveLength(1);
    expect(within(desktopOnly[0]).getByRole('button', { name: 'Tienda' })).toBeInTheDocument();
  });
});
