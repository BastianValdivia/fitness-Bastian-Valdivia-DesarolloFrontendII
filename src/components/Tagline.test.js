import { render, screen } from '@testing-library/react';
import Tagline from './Tagline';
import { APP_TAGLINE } from '../config/appConfig';

describe('Tagline', () => {
  it('muestra el eslogan completo', () => {
    render(<Tagline />);

    expect(screen.getByTestId('tagline')).toHaveTextContent(APP_TAGLINE);
  });

  it('resalta solo la última palabra', () => {
    render(<Tagline className="extra" />);

    const words = APP_TAGLINE.split(' ');
    const lastWord = screen.getByText(words[words.length - 1]);

    expect(lastWord).toHaveClass('tagline__word--accent');
    expect(screen.getByText(words[0])).not.toHaveClass('tagline__word--accent');
    expect(screen.getByTestId('tagline')).toHaveClass('tagline', 'extra');
  });
});
