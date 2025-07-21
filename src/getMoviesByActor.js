const movies = require("../data/movies");

function getMoviesByActor(ator) {
  return movies.filter((movie) => movie.elenco.includes(ator)) || [];
}

module.exports = {
  getMoviesByActor,
};
