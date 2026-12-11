import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CartButton from './CartButton';

describe('CartButton', () => {
  it('llama a onClick al presionar el botón del carrito', async () => {
    const onClick = jest.fn();
    render(<CartButton onClick={onClick} />);

    await userEvent.click(screen.getByRole('button', { name: 'Carrito' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
