import { PROMO } from '../data/promo';
import { ArrowRightIcon } from './Icons';

// Banner de promoción de la tienda. El botón avisa a quien lo usa mediante onAction.
function PromoBanner({ onAction }) {
  return (
    <section className="promo" aria-label="Promoción" data-testid="promo">
      <div className="promo__text">
        <p className="promo__eyebrow">{PROMO.eyebrow}</p>
        <p className="promo__headline">
          {PROMO.discount} <span className="promo__highlight">{PROMO.highlight}</span>
        </p>
        <p className="promo__note">{PROMO.note}</p>
      </div>

      <button type="button" className="promo__button" data-testid="promo-button" onClick={onAction}>
        {PROMO.buttonLabel}
        <ArrowRightIcon />
      </button>
    </section>
  );
}

export default PromoBanner;
