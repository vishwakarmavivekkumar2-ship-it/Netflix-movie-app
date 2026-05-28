import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import MovieRow from "./components/MovieRow";

function App() {
  return (
    <div>
      <Navbar />

      <Banner />

      <MovieRow title="Trending Now" />

      <MovieRow title="Popular Shows" />

      <MovieRow title="Top Rated" />
    </div>
  );
}

export default App;