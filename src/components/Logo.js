import { APP_NAME, IMAGES, MOBILE_MEDIA_QUERY } from '../config/appConfig';

// El navegador elige el logo según el ancho: versión móvil hasta el breakpoint, versión escritorio arriba.
function Logo() {
  return (
    <picture>
      <source data-testid="logo-mobile-source" media={MOBILE_MEDIA_QUERY} srcSet={IMAGES.logoMobile} />
      <img className="logo" src={IMAGES.logoDesktop} alt={APP_NAME} />
    </picture>
  );
}

export default Logo;
