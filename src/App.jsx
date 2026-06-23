import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import ProductsPage from './components/ProductsPage.jsx'
import { mockProducts } from './data/mockProducts.js'

// ⚠️ PROBLEMA: App.jsx hace demasiado — estado, efectos, filtrado y persistencia mezclados aquí.
function App() {
  const [products] = useState(mockProducts)
  const [favorites, setFavorites] = useState([])
  const [search, setSearch] = useState('')

  // ⚠️ PROBLEMA: acceso directo a localStorage en el componente raíz (sin capa de servicio).
  useEffect(() => {
    const stored = localStorage.getItem('favorites')
    if (stored) {
      try {
        setFavorites(JSON.parse(stored))
      } catch {
        setFavorites([])
      }
    }
  }, [])

  // ⚠️ PROBLEMA: otro efecto que persiste — la lógica de storage está duplicada en varios archivos.
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  // ⚠️ PROBLEMA: lógica de filtrado mezclada con el layout principal.
  const filteredProducts = products.filter((product) => {
    const term = search.trim().toLowerCase()
    if (!term) return true
    return (
      product.title.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term)
    )
  })

  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId)
      }
      return [...prev, productId]
    })
  }

  return (
    <div className="app">
      <Header
        favoritesCount={favorites.length}
        search={search}
        onSearchChange={setSearch}
      />
      <main className="app__main">
        {/* ⚠️ PROBLEMA: prop drilling — favorites y setFavorites bajan por 3 niveles */}
        <ProductsPage
          products={filteredProducts}
          favorites={favorites}
          setFavorites={setFavorites}
          onToggleFavorite={toggleFavorite}
          search={search}
        />
      </main>
    </div>
  )
}

export default App
