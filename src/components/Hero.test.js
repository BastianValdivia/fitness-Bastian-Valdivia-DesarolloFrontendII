import { render, screen } from '@testing-library/react';
import Hero from './Hero';
import { APP_TAGLINE } from '../config/appConfig';

describe('Hero', () => {
  it('muestra el eslogan y recibe una imagen para escritorio y otra para móvil', () => {
    render(<Hero />);

    const hero = screen.getByTestId('hero');

    expect(hero).toHaveTextContent(APP_TAGLINE);
    expect(hero.style.getPropertyValue('--hero-image-desktop')).toContain('/images/hero_desktop.png');
    expect(hero.style.getPropertyValue('--hero-image-mobile')).toContain('/images/hero_movile.png');
  });
});
