import { BagIcon } from './Icons';

// Botón de la bolsa de compras. Todavía no hay carrito: quien lo usa decide qué avisar al tocarlo.
function CartButton({ onClick }) {
  return (
    <button
      type="button"
      className="icon-button"
      aria-label="Carrito"
      data-testid="cart-button"
      onClick={onClick}
    >
      <BagIcon />
    </button>
  );
}

export default CartButton;
