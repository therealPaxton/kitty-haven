import './Header.css';
import SkipLink from './SkipLink.jsx';
import Nav from './Nav.jsx';

function Header({ page, pages }) {
  return (
    <header className="header">
      <SkipLink />
      <div className="header__inner">
        <a className="header__brand" href="#home">
          <img className="header__logo" src="./favicon.svg" alt="" width="40" height="40" />
          <span className="header__name">Whisker Haven</span>
        </a>
        <Nav page={page} pages={pages} />
      </div>
    </header>
  );
}

export default Header;
