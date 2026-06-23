// ⚠️ PROBLEMA: ProductCard conoce localStorage y manipula favorites directamente.
function ProductCard({ product, favorites, setFavorites, onToggleFavorite }) {
  const isFavorite = favorites.includes(product.id)

  const handleToggle = () => {
    // ⚠️ PROBLEMA: duplicamos la lógica de toggle — App ya tiene onToggleFavorite.
    onToggleFavorite(product.id)

    // ⚠️ PROBLEMA: acceso directo a localStorage desde un componente de presentación.
    const stored = localStorage.getItem('favorites')
    let current = []
    try {
      current = stored ? JSON.parse(stored) : []
    } catch {
      current = []
    }

    const next = current.includes(product.id)
      ? current.filter((id) => id !== product.id)
      : [...current, product.id]

    localStorage.setItem('favorites', JSON.stringify(next))

    // ⚠️ PROBLEMA: setFavorites llegó por prop drilling solo para "sincronizar" manualmente.
    setFavorites(next)
  }

  return (
    <article className="product-card">
      <img
        className="product-card__image"
        src={product.image}
        alt={product.title}
        loading="lazy"
      />
      <div className="product-card__body">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__description">{product.description}</p>
        <div className="product-card__footer">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          <button
            type="button"
            className={`product-card__favorite ${isFavorite ? 'is-active' : ''}`}
            onClick={handleToggle}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            {isFavorite ? '♥ Favorito' : '♡ Marcar'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
