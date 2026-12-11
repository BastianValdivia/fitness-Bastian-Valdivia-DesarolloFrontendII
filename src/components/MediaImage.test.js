import { fireEvent, render, screen } from '@testing-library/react';
import MediaImage from './MediaImage';

describe('MediaImage', () => {
  it('muestra la imagen indicada', () => {
    render(<MediaImage src="/images/cardio_fitness.png" className="media" />);

    expect(screen.getByTestId('media-image')).toHaveAttribute('src', '/images/cardio_fitness.png');
  });

  it('oculta la imagen si el archivo no se puede cargar', () => {
    render(<MediaImage src="/images/no_existe.png" className="media" />);
    const image = screen.getByTestId('media-image');

    fireEvent.error(image);

    expect(image).not.toBeVisible();
  });

  it('no muestra imagen si no recibe una ruta', () => {
    render(<MediaImage className="media" />);

    expect(screen.queryByTestId('media-image')).not.toBeInTheDocument();
  });
});
