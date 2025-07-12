const movies = require("../data/movies");

function getMoviesByActor(ator) {
  const moviesWithActor = movies.filter((movie) => movie.elenco.includes(ator));
  if (moviesWithActor.length === 0) return [];
  return moviesWithActor;
}

module.exports = {
  getMoviesByActor,
};
