import { useRef } from 'react';
import { PRODUCT_IMAGES_PATH } from '../config/appConfig';
import { PRODUCTS } from '../data/products';
import { formatPrice, toFileName } from '../utils/format';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';
import MediaImage from './MediaImage';

// Productos de la marca en un carrusel horizontal (flechas en escritorio, deslizar en móvil).
function ProductsSection({ onViewAll }) {
  const trackRef = useRef(null);

  // Cada clic avanza o retrocede un "ancho" del carrusel.
  const scrollTrack = (direction) => {
    const track = trackRef.current;
    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
  };

  return (
    <section className="products" aria-labelledby="products-title" data-testid="products-section">
      <div className="products__header">
        <div>
          <h2 id="products-title" className="section-title">
            Equipate para entrenar
          </h2>
          <p className="section-subtitle">Calidad y estilo para tu entrenamiento</p>
        </div>
        <button
          type="button"
          className="products__all"
          aria-label="Ver todos los productos"
          data-testid="products-all"
          onClick={onViewAll}
        >
          <span className="products__all-long">Ver todos los productos</span>
          <span className="products__all-short">Ver todos</span>
          <ArrowRightIcon />
        </button>
      </div>

      <div className="products__viewport">
        <button
          type="button"
          className="products__arrow products__arrow--prev"
          aria-label="Productos anteriores"
          data-testid="products-prev"
          onClick={() => scrollTrack(-1)}
        >
          <ChevronLeftIcon />
        </button>

        <ul className="products__track" ref={trackRef}>
          {PRODUCTS.map((product) => (
            <li key={product.id} className="product-card" data-testid={`product-card-${product.id}`}>
              <MediaImage
                src={`${PRODUCT_IMAGES_PATH}/${toFileName(product.name)}.png`}
                className="product-card__media"
              />
              <span className="product-card__body">
                <span className="product-card__name">{product.name}</span>
                <span className="product-card__price">{formatPrice(product.price)}</span>
              </span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="products__arrow products__arrow--next"
          aria-label="Productos siguientes"
          data-testid="products-next"
          onClick={() => scrollTrack(1)}
        >
          <ChevronRightIcon />
        </button>
      </div>
    </section>
  );
}

export default ProductsSection;
