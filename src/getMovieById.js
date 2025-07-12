const movies = require("../data/movies");

function getMovieById(id) {
  const movieFound = movies.find((movie) => movie.id === id);
  if (movieFound) {
    return movieFound;
  }
  return undefined;
}

module.exports = {
  getMovieById,
};
