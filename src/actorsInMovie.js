const movies = require("../data/movies");

const actorsInMovie = (titulo) => {
  const movie = movies.find((movie) => movie.titulo === titulo);
  if (!movie) return "Filme não encontrado.";
  return movie.elenco.slice(0, 2);
};

module.exports = {
  actorsInMovie,
};

console.log(actorsInMovie(movies));
