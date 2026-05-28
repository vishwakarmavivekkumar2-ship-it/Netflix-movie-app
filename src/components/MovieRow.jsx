import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import MovieCard from "./MovieCard";

function MovieRow({ title }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await axiosInstance.get(
        "/search/shows?q=all"
      );

      setMovies(
        response.data.map((item) => item.show)
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="row">
      <h2>{title}</h2>

      <div className="movie-row">
        {movies.map((movie, index) => (
          <MovieCard
            key={index}
            movie={movie}
          />
        ))}
      </div>
    </div>
  );
}

export default MovieRow;