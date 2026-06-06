function Header() {
  return (
    <header className="header">
      <a className="header__brand" href="/" aria-label="Pet Care Planner home">
        PCP
      </a>
      <nav className="header__nav" aria-label="Primary navigation">
        <a className="header__link" href="#pet-profile">Pet profile</a>
        <a className="header__link" href="#tasks">Tasks</a>
      </nav>
    </header>
  );
}

export default Header;
