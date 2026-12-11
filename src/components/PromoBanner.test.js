import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PromoBanner from './PromoBanner';
import { PROMO } from '../data/promo';

describe('PromoBanner', () => {
  it('muestra el texto de la promoción', () => {
    render(<PromoBanner onAction={() => {}} />);

    expect(screen.getByText(PROMO.eyebrow)).toBeInTheDocument();
    expect(screen.getByText(PROMO.discount)).toBeInTheDocument();
    expect(screen.getByText(PROMO.highlight)).toBeInTheDocument();
    expect(screen.getByText(PROMO.note)).toBeInTheDocument();
  });

  it('llama a onAction al presionar el botón', async () => {
    const onAction = jest.fn();
    render(<PromoBanner onAction={onAction} />);

    await userEvent.click(screen.getByRole('button', { name: PROMO.buttonLabel }));

    expect(onAction).toHaveBeenCalledTimes(1);
  });
});
