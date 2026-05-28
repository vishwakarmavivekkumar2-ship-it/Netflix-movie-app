function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img
        src={
          movie?.image?.medium
            ? movie.image.medium
            : "https://dummyimage.com/210x295/444/fff&text=No+Image"
        }
        alt={movie.name}
      />

      <h3>{movie.name}</h3>
    </div>
  );
}

export default MovieCard;