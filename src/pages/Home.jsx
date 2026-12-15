
import { items } from '../data/item';

function Home() {
  return (
    <div>
      <h1>Welcome to My Movie Collection</h1>
      <p>Explore my favourite movies!</p>

      <p>Total movies in my collection: {items.length}</p>
    </div>
  );
}

export default Home;
