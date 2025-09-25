import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header>
        <Link className="logo" to="/">Capixaba Flix</Link>
        <Link className="favoritos" to="/favorites">Meus Filmes</Link>
    </header>
  )
}

export default Header