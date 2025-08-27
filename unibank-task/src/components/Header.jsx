const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav-bar">
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#">Kartlar</a>
            </li>
            <li className="nav-item">
              <a href="#">Kreditlər</a>
            </li>
            <li className="nav-item">
              <a href="#">Əmanətlər</a>
            </li>
            <li className="nav-item">
              <a href="#">Köçürmələr</a>
            </li>
            <li className="nav-item">
              <a href="#">Online xidmətlər</a>
            </li>
            <li className="nav-item">
              <a href="#">Əlavə xitmətlər</a>
            </li>
            <li className="nav-item">
              <a href="#">Kampaniyalar</a>
            </li>
          </ul>
          <div className="support">
            <a href="tel:117">
              <i class="fa-solid fa-phone"></i>
              <span>117</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
