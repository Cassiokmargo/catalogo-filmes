import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import './info-movie.css';

import api from "../../services/api";
import { toast } from "react-toastify";

function Movie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMovie() {
       await api.get(`/movie/${id}`, {
        params:{
          api_key: "30610402bb94f580b6079e73ebba059f",
          language: "pt-BR", 
        }
       })
       .then((response) => {
        setMovie(response.data);  
        setLoading(false);
       })
       .catch(() => {
        console.log("Filme não encontrado");
        navigate("/", { replace: true } );
        return;
       })
    }

    loadMovie();

    return () => {
      console.log("Componente desmontado");
    }
  }, [navigate, id])

  function saveMovie() {
    const myList = localStorage.getItem("@capixabaflix");

    let savedMovies = JSON.parse(myList) || [];

    const hasMovie = savedMovies.some((saveMovie) => saveMovie.id === movie.id)

    if(hasMovie) {
      toast.warn("Esse filme já está na sua lista!")
      return;
    } 

    savedMovies.push(movie);
    localStorage.setItem("@capixabaflix", JSON.stringify(savedMovies));
    toast.success("Filme salvo com sucesso!");
  }

  if(loading) {
    return (
      <div className="info_movie">
        <h2>Carregando detalhes...</h2>
      </div>
    )
  }


  return (
    <div className="info_movie">
        <h1>{movie.title}</h1>
        <img src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`} alt={movie.title}/>

        <h3>Sinopse</h3>
        <span>{movie.overview}</span>

        <strong>Avaliação: {movie.vote_average} / 10</strong>

        <div className="area_buttons">
          <button onClick={saveMovie}>Salvar</button>
          <button>
            <a target="_blank" rel="noopener noreferrer external" href={`https://youtube.com/results?search_query=${movie.title} Trailer`}>Trailer</a>
          </button>

        </div>

    </div>
  )
}

export default Movie;