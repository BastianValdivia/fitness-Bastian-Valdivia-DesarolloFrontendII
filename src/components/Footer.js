import { APP_NAME, CONTACT } from '../config/appConfig';
import { FOOTER_COLUMNS, FOOTER_LEGAL, FOOTER_SOCIAL } from '../data/footer';
import { comingSoonMessage } from '../utils/format';
import { MailIcon, MapPinIcon, PhoneIcon, SocialIcon } from './Icons';
import Logo from './Logo';
import Tagline from './Tagline';

// Footer: marca, datos de contacto (desde ".env"), enlaces simulados y legales.
// Cada enlace simulado avisa con onNotice que todavía no está disponible.
function Footer({ onNotice }) {
  const notify = (label) => () => onNotice(comingSoonMessage(label));

  return (
    <footer className="footer" data-testid="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <Logo />
          <Tagline className="footer__tagline" />

          <ul className="footer__contact">
            <li data-testid="footer-address">
              <MapPinIcon />
              {CONTACT.address}
            </li>
            <li data-testid="footer-phone">
              <PhoneIcon />
              {CONTACT.phone}
            </li>
            <li data-testid="footer-email">
              <MailIcon />
              {CONTACT.email}
            </li>
          </ul>

          <ul className="footer__social" aria-label="Redes sociales">
            {FOOTER_SOCIAL.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  className="footer__social-button"
                  aria-label={name}
                  onClick={notify(name)}
                >
                  <SocialIcon name={name} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <nav key={column.id} className="footer__column" aria-label={column.title}>
            <h2 className="footer__heading">{column.title}</h2>
            <ul className="footer__links">
              {column.links.map((label) => (
                <li key={label}>
                  <button type="button" className="footer__link" onClick={notify(label)}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="footer__bottom">
        <p className="footer__copyright">
          © {new Date().getFullYear()} {APP_NAME}. Todos los derechos reservados.
        </p>
        <ul className="footer__legal">
          {FOOTER_LEGAL.map((label) => (
            <li key={label}>
              <button type="button" className="footer__link footer__link--small" onClick={notify(label)}>
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
