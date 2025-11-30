import { Routes, Route } from 'react-router-dom';
import MovieDetails from '../components/MovieDetails';
import Cast from '../components/Cast';
import Reviews from '../components/Reviews';

function MoviePage() {
  return (
    <div>
      <h1>Movie Details</h1>
      <Routes>
        <Route path="/" element={<MovieDetails />} />
        <Route path="cast" element={<Cast />} />
        <Route path="reviews" element={<Reviews />} />
      </Routes>
    </div>
  );
}

export default MoviePage;