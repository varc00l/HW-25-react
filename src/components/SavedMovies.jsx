import React from 'react';

const SavedMovies = () => {
  // This state will hold the saved movies
  const [savedMovies, setSavedMovies] = React.useState([]);

  // Function to fetch saved movies from local storage or an API
  const fetchSavedMovies = () => {
    const movies = JSON.parse(localStorage.getItem('savedMovies')) || [];
    setSavedMovies(movies);
  };

  // useEffect to fetch saved movies when the component mounts
  React.useEffect(() => {
    fetchSavedMovies();
  }, []);

  return (
    <div>
      <h1>Saved Movies</h1>
      {savedMovies.length === 0 ? (
        <p>No saved movies found.</p>
      ) : (
        <ul>
          {savedMovies.map((movie, index) => (
            <li key={index}>{movie.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SavedMovies;