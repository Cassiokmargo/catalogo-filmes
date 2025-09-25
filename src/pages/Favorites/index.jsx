import { useEffect, useState } from 'react';
import './Favorites.css';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Favorites = () => {

  const [movie, setMovie] = useState([]);

  useEffect(() => {
    const myList = localStorage.getItem("@capixabaflix");
    setMovie(JSON.parse(myList) || [])
  }, [])

  function deleteMovie(id) {
    let filterMovies = movie.filter((item) => {
      return (item.id !== id)
    })

    setMovie(filterMovies);
    localStorage.setItem("@capixabaflix", JSON.stringify(filterMovies))
    toast.success("Filme removido com sucesso!")
  }


  return (
    <div className='my_movies'>
        <h1>Meus filmes</h1>

        {movie.length === 0 && <span>Você não possui nenhum filme salvo :( </span>}
        <ul>
          {movie.map((item) => {
            return (
              <li key={item.id}>
                <span>{item.title}</span>
                <div>
                  <Link to={`/movie/${item.id}`}>Ver detalhes</Link>
                  <button className='excluir' onClick={() => deleteMovie(item.id)}>Excluir</button>
                </div>
              </li>
            )
          })}
        </ul>
    </div>
  )
}

export default Favorites