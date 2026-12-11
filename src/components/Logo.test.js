import { render, screen } from '@testing-library/react';
import Logo from './Logo';
import { APP_NAME, MOBILE_MEDIA_QUERY } from '../config/appConfig';

describe('Logo', () => {
  it('muestra el logo de escritorio con el nombre de la app como texto alternativo', () => {
    render(<Logo />);

    expect(screen.getByRole('img', { name: APP_NAME })).toHaveAttribute(
      'src',
      expect.stringContaining('/images/demonfit_desktop.png')
    );
  });

  it('usa el logo móvil en pantallas angostas', () => {
    render(<Logo />);

    const mobileSource = screen.getByTestId('logo-mobile-source');

    expect(mobileSource).toHaveAttribute('media', MOBILE_MEDIA_QUERY);
    expect(mobileSource).toHaveAttribute('srcset', expect.stringContaining('/images/demonfit_movile.png'));
  });
});
