// Imagen decorativa con corte diagonal. Si el archivo falta, se oculta y queda el bloque de color.
function MediaImage({ src, className }) {
  return (
    <span className={className} aria-hidden="true">
      {src && (
        <img
          src={src}
          alt=""
          data-testid="media-image"
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
      )}
    </span>
  );
}

export default MediaImage;
