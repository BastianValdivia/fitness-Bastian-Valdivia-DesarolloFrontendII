import { IMAGES } from '../config/appConfig';
import Tagline from './Tagline';

// Banner principal: las imágenes se pasan como variables CSS para que las rutas queden en appConfig.
// El CSS elige la de escritorio o la de móvil según el ancho (ver App.css).
function Hero() {
  return (
    <section
      className="hero"
      style={{
        '--hero-image-desktop': `url(${IMAGES.heroDesktop})`,
        '--hero-image-mobile': `url(${IMAGES.heroMobile})`,
      }}
      aria-label="Presentación"
      data-testid="hero"
    >
      <Tagline className="hero__tagline" />
    </section>
  );
}

export default Hero;
