import './Erro.css';
import { Link } from "react-router-dom";

const Erro = () => {
  return (
    <div className="not_found">
        <h1>404</h1>
        <h2>Página não econtrada!</h2>
        <Link to='/'>Veja todos os filmes!</Link>
    </div>
  )
}

export default Erro