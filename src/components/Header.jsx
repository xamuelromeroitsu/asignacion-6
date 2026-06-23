// ⚠️ PROBLEMA: Header recibe demasiadas props; el contador podría calcularse más cerca del estado.
function Header({ favoritesCount, search, onSearchChange }) {
  return (
    <header className="header">
      <div className="header__brand">
        <h1>Tienda de favoritos</h1>
        <span className="header__badge" title="Productos marcados como favoritos">
          ♥ {favoritesCount}
        </span>
      </div>
      <input
        className="header__search"
        type="search"
        placeholder="Buscar productos..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        aria-label="Buscar productos"
      />
    </header>
  )
}

export default Header
