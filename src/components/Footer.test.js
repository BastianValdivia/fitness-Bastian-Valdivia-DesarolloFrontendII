import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Footer from './Footer';
import { APP_NAME, CONTACT } from '../config/appConfig';
import { FOOTER_COLUMNS, FOOTER_LEGAL, FOOTER_SOCIAL } from '../data/footer';

describe('Footer', () => {
  it('muestra los datos de contacto que vienen de la configuración', () => {
    render(<Footer onNotice={() => {}} />);

    expect(screen.getByTestId('footer-address')).toHaveTextContent(CONTACT.address);
    expect(screen.getByTestId('footer-phone')).toHaveTextContent(CONTACT.phone);
    expect(screen.getByTestId('footer-email')).toHaveTextContent(CONTACT.email);
  });

  it('muestra las columnas de enlaces, las redes y los enlaces legales', () => {
    render(<Footer onNotice={() => {}} />);

    FOOTER_COLUMNS.forEach((column) => {
      expect(screen.getByRole('navigation', { name: column.title })).toBeInTheDocument();
      column.links.forEach((label) => {
        expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
      });
    });
    FOOTER_SOCIAL.forEach((name) => {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    });
    FOOTER_LEGAL.forEach((label) => {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    });
  });

  it('muestra el año actual y el nombre de la app en los derechos reservados', () => {
    render(<Footer onNotice={() => {}} />);

    expect(
      screen.getByText(`© ${new Date().getFullYear()} ${APP_NAME}. Todos los derechos reservados.`)
    ).toBeInTheDocument();
  });

  it('avisa que el enlace estará disponible próximamente al tocarlo', async () => {
    const onNotice = jest.fn();
    render(<Footer onNotice={onNotice} />);

    await userEvent.click(screen.getByRole('button', { name: 'Centro de Ayuda' }));
    await userEvent.click(screen.getByRole('button', { name: 'Instagram' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cookies' }));

    expect(onNotice).toHaveBeenNthCalledWith(1, 'Centro de Ayuda estará disponible próximamente.');
    expect(onNotice).toHaveBeenNthCalledWith(2, 'Instagram estará disponible próximamente.');
    expect(onNotice).toHaveBeenNthCalledWith(3, 'Cookies estará disponible próximamente.');
  });
});
