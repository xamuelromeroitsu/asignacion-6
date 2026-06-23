import ProductCard from './ProductCard.jsx'

// ⚠️ PROBLEMA: otro eslabón del prop drilling — pasa favorites/setFavorites sin usarlos.
function ProductGrid({ products, favorites, setFavorites, onToggleFavorite }) {
  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            favorites={favorites}
            setFavorites={setFavorites}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  )
}

export default ProductGrid
