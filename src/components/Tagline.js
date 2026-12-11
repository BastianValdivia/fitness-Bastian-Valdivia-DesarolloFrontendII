import { APP_TAGLINE } from '../config/appConfig';

// Muestra el eslogan con una palabra por línea y la última resaltada con el color de acento.
function Tagline({ className = '' }) {
  const words = APP_TAGLINE.split(' ');

  return (
    <p className={`tagline ${className}`.trim()} data-testid="tagline">
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={index === words.length - 1 ? 'tagline__word tagline__word--accent' : 'tagline__word'}
        >
          {`${word} `}
        </span>
      ))}
    </p>
  );
}

export default Tagline;
