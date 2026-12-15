
import { useState } from 'react';
import { items } from '../data/item';
import ItemCard from '../components/ItemCard';

function Items() {
  const [search, setSearch] = useState('');

  const filteredItems = items.filter((movie) =>
    movie.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>My Movie Collection</h1>
      <p>All my favourite movies in one place.</p>

      <input
        type="text"
        placeholder="Search for a movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Showing {filteredItems.length} of {items.length} movies</p>

      {filteredItems.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <div className="movie-grid">
          {filteredItems.map((movie) => (
            <ItemCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Items;
