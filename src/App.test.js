import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { APP_NAME, APP_TAGLINE, NOTICE_DURATION_MS } from './config/appConfig';

describe('App', () => {
  it('muestra la marca, el banner, la navegación y la lista de entrenamientos', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: APP_NAME })).toBeInTheDocument();
    expect(screen.getByTestId('hero')).toHaveTextContent(APP_TAGLINE);
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Notificaciones' })).toBeInTheDocument();
    expect(await screen.findByText('Cardio Fitness')).toBeInTheDocument();
  });

  it('abre el detalle del entrenamiento elegido en lugar de la lista', async () => {
    render(<App />);

    await userEvent.click(await screen.findByRole('button', { name: /Fuerza Total/ }));

    expect(await screen.findByText('Sentadillas')).toBeInTheDocument();
    expect(screen.getByText('300 kcal')).toBeInTheDocument();
    expect(screen.queryByTestId('hero')).not.toBeInTheDocument();
    expect(screen.queryByTestId('workout-list')).not.toBeInTheDocument();
  });

  it('vuelve a la lista con el botón del detalle', async () => {
    render(<App />);
    await userEvent.click(await screen.findByRole('button', { name: /Cardio Fitness/ }));
    await screen.findByText('Rodillas arriba');

    await userEvent.click(screen.getByRole('button', { name: 'Volver a la lista' }));

    expect(screen.queryByTestId('workout-detail')).not.toBeInTheDocument();
    expect(await screen.findByTestId('workout-list')).toBeInTheDocument();
  });

  it('vuelve a la lista con Inicio desde la navegación', async () => {
    render(<App />);
    await userEvent.click(await screen.findByRole('button', { name: /HIIT Express/ }));
    await screen.findByText('Burpees');

    const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
    await userEvent.click(within(nav).getByRole('button', { name: 'Inicio' }));

    expect(screen.queryByTestId('workout-detail')).not.toBeInTheDocument();
    expect(await screen.findByTestId('workout-list')).toBeInTheDocument();
  });

  it('muestra la sección de productos en la lista y no en el detalle', async () => {
    render(<App />);

    expect(await screen.findByTestId('products-section')).toBeInTheDocument();

    await userEvent.click(await screen.findByRole('button', { name: /Cardio Fitness/ }));
    await screen.findByText('Rodillas arriba');

    expect(screen.queryByTestId('products-section')).not.toBeInTheDocument();
  });

  describe('avisos de "próximamente"', () => {
    afterEach(() => {
      jest.useRealTimers();
    });

    it('avisa al tocar una sección que no existe y lo oculta después de unos segundos', () => {
      jest.useFakeTimers();
      render(<App />);

      fireEvent.click(screen.getByRole('button', { name: 'Favoritos' }));
      expect(screen.getByTestId('notice')).toHaveTextContent('Favoritos estará disponible próximamente.');

      act(() => {
        jest.advanceTimersByTime(NOTICE_DURATION_MS);
      });
      expect(screen.queryByTestId('notice')).not.toBeInTheDocument();
    });

    it('avisa que el carrito todavía no está disponible', () => {
      render(<App />);

      fireEvent.click(screen.getByRole('button', { name: 'Carrito' }));

      expect(screen.getByTestId('notice')).toHaveTextContent('El carrito estará disponible próximamente.');
    });

    it('avisa que la tienda todavía no está disponible con el botón del banner de promoción', async () => {
      render(<App />);

      fireEvent.click(await screen.findByTestId('promo-button'));

      expect(screen.getByTestId('notice')).toHaveTextContent('La tienda estará disponible próximamente.');
    });

    it('avisa que la tienda todavía no está disponible con "Ver todos los productos"', () => {
      render(<App />);

      fireEvent.click(screen.getByRole('button', { name: 'Ver todos los productos' }));

      expect(screen.getByTestId('notice')).toHaveTextContent('La tienda estará disponible próximamente.');
    });
  });

  describe('plan y entrenamientos hechos', () => {
    const openWorkout = async (name) => {
      await userEvent.click(await screen.findByRole('button', { name: new RegExp(name) }));
      await screen.findByTestId('plan-button');
    };

    it('marca un entrenamiento como hecho y lo muestra en su tarjeta', async () => {
      render(<App />);
      await openWorkout('Cardio Fitness');

      await userEvent.click(screen.getByRole('button', { name: 'Marcar como hecho' }));
      expect(screen.getByRole('button', { name: 'Hecho' })).toHaveAttribute('aria-pressed', 'true');

      await userEvent.click(screen.getByRole('button', { name: 'Volver a la lista' }));

      expect(await screen.findByTestId('workout-status-1')).toHaveTextContent('Hecho');
    });

    it('guarda un entrenamiento en el plan y lo lista en Mis Rutinas con su avance', async () => {
      render(<App />);
      await openWorkout('Fuerza Total');
      await userEvent.click(screen.getByRole('button', { name: 'Guardar en mi plan' }));
      expect(screen.getByRole('button', { name: 'En mi plan' })).toBeInTheDocument();

      await userEvent.click(screen.getByRole('button', { name: 'Mis Rutinas' }));

      expect(await screen.findByTestId('my-plan')).toBeInTheDocument();
      expect(await screen.findByText('Fuerza Total')).toBeInTheDocument();
      expect(screen.queryByText('Cardio Fitness')).not.toBeInTheDocument();
      expect(screen.getByTestId('my-plan-progress')).toHaveTextContent('0 de 1 completados');
      expect(screen.getByRole('button', { name: 'Mis Rutinas' })).toHaveAttribute('aria-current', 'page');
    });

    it('conserva el plan al volver a abrir la app', async () => {
      const { unmount } = render(<App />);
      await openWorkout('HIIT Express');
      await userEvent.click(screen.getByRole('button', { name: 'Guardar en mi plan' }));
      unmount();

      render(<App />);

      expect(await screen.findByTestId('workout-status-4')).toHaveTextContent('En mi plan');
    });

    it('muestra un mensaje en Mis Rutinas si todavía no hay nada y permite volver a elegir', async () => {
      render(<App />);

      await userEvent.click(screen.getByRole('button', { name: 'Mis Rutinas' }));
      expect(screen.getByTestId('my-plan-empty')).toBeInTheDocument();

      await userEvent.click(screen.getByTestId('my-plan-browse'));

      expect(await screen.findByTestId('workout-list')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Inicio' })).toHaveAttribute('aria-current', 'page');
    });

    it('vuelve a Mis Rutinas al cerrar un detalle que se abrió desde ahí', async () => {
      render(<App />);
      await openWorkout('Cardio Fitness');
      await userEvent.click(screen.getByRole('button', { name: 'Guardar en mi plan' }));
      await userEvent.click(screen.getByRole('button', { name: 'Mis Rutinas' }));
      await userEvent.click(await screen.findByRole('button', { name: /Cardio Fitness/ }));
      await screen.findByTestId('plan-button');

      await userEvent.click(screen.getByRole('button', { name: 'Volver a la lista' }));

      expect(await screen.findByTestId('my-plan')).toBeInTheDocument();
    });
  });

  describe('footer', () => {
    it('se muestra en todas las pantallas', async () => {
      render(<App />);
      expect(screen.getByTestId('footer')).toBeInTheDocument();

      await userEvent.click(screen.getByRole('button', { name: 'Mis Rutinas' }));

      expect(screen.getByTestId('footer')).toBeInTheDocument();
    });

    it('avisa que el enlace estará disponible próximamente', async () => {
      render(<App />);

      await userEvent.click(screen.getByRole('button', { name: 'Blog' }));

      expect(screen.getByTestId('notice')).toHaveTextContent('Blog estará disponible próximamente.');
    });
  });
});
