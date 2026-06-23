import ProductGrid from './ProductGrid.jsx'

// ⚠️ PROBLEMA: capa intermedia innecesaria — solo reenvía props (prop drilling).
function ProductsPage({ products, favorites, setFavorites, onToggleFavorite, search }) {
  return (
    <section className="products-page">
      <h2 className="products-page__title">
        {search.trim() ? `Resultados para "${search.trim()}"` : 'Catálogo'}
      </h2>
      {products.length === 0 ? (
        <p className="products-page__empty">No hay productos que coincidan con tu búsqueda.</p>
      ) : (
        <ProductGrid
          products={products}
          favorites={favorites}
          setFavorites={setFavorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}

export default ProductsPage
