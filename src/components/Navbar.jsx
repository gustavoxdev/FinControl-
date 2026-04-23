function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="navbar__logo" aria-label="FinControl">
        <span className="navbar__logo-icon" aria-hidden="true">
          <span className="navbar__logo-dot"></span>
          <span className="navbar__logo-bar navbar__logo-bar--small"></span>
          <span className="navbar__logo-bar navbar__logo-bar--medium"></span>
          <span className="navbar__logo-bar navbar__logo-bar--large"></span>
        </span>
        <span className="navbar__logo-text">FinControl</span>
      </a>

      <nav className="navbar__menu" aria-label="Principal">
        <a href="#dashboard" className="navbar__link">
          Dashboard
        </a>
        <a href="#transacoes" className="navbar__link">
          Transacoes
        </a>
      </nav>
    </header>
  )
}

export default Navbar
