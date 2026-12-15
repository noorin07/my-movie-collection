
import { useParams, Link } from 'react-router-dom';
import { items } from '../data/item';

function ItemDetails() {
  const { id } = useParams();

  const movie = items.find((item) => item.id === Number(id));

  if (!movie) {
    return (
      <div>
        <h1>Movie Not Found</h1>
        <Link to="/items">Back to Movies</Link>
      </div>
    );
  }

  return (
    <div className="movie-card">
      <h1>{movie.name}</h1>
      <p>Category: {movie.category}</p>
      <p>Year: {movie.year}</p>
      <p>Rating: {movie.rating}/10</p>

      <Link to="/items">Back to Movies</Link>
    </div>
  );
}

export default ItemDetails;
