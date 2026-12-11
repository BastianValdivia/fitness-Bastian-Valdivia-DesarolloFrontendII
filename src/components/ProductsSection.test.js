import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductsSection from './ProductsSection';
import { PRODUCTS } from '../data/products';

describe('ProductsSection', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('muestra el título y un producto por cada elemento de los datos, con su precio', () => {
    render(<ProductsSection onViewAll={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Equipate para entrenar' })).toBeInTheDocument();
    expect(screen.getAllByTestId(/^product-card-/)).toHaveLength(PRODUCTS.length);
    expect(screen.getByText('Bolso Deportivo DemonFit')).toBeInTheDocument();
    expect(screen.getByText('$49.990')).toBeInTheDocument();
    expect(screen.getByText('$14.990')).toBeInTheDocument();
  });

  it('busca la imagen de cada producto según su nombre', () => {
    render(<ProductsSection onViewAll={() => {}} />);

    const sources = screen.getAllByTestId('media-image').map((image) => image.getAttribute('src'));

    expect(sources).toEqual([
      '/images/productos/bolso_deportivo_demonfit.png',
      '/images/productos/shaker_demonfit_750ml.png',
      '/images/productos/toalla_deportiva.png',
      '/images/productos/remera_deportiva.png',
    ]);
  });

  it('llama a onViewAll con el botón "Ver todos los productos"', async () => {
    const onViewAll = jest.fn();
    render(<ProductsSection onViewAll={onViewAll} />);

    await userEvent.click(screen.getByRole('button', { name: 'Ver todos los productos' }));

    expect(onViewAll).toHaveBeenCalledTimes(1);
  });

  it('desplaza el carrusel un ancho hacia cada lado con las flechas', async () => {
    jest.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(300);
    const scrollBy = jest.spyOn(Element.prototype, 'scrollBy');
    render(<ProductsSection onViewAll={() => {}} />);

    await userEvent.click(screen.getByRole('button', { name: 'Productos siguientes' }));
    await userEvent.click(screen.getByRole('button', { name: 'Productos anteriores' }));

    expect(scrollBy).toHaveBeenNthCalledWith(1, { left: 300, behavior: 'smooth' });
    expect(scrollBy).toHaveBeenNthCalledWith(2, { left: -300, behavior: 'smooth' });
  });
});
