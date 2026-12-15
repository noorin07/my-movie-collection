import { Link } from 'react-router-dom';

function ItemCard({ movie }) {
  return (
    <Link to={`/items/${movie.id}`} className="movie-card">
      <h2>{movie.name}</h2>
      <p>Category: {movie.category}</p>
      <p>Year: {movie.year}</p>
      <p>Rating: {movie.rating}/10</p>
    </Link>
  );
}

export default ItemCard;