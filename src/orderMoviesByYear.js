const movies = require("../data/movies");

const orderMoviesByYear = (movies) => {
  return [...movies].sort((a, b) => a.anoLancamento - b.anoLancamento) ?? [];
};

module.exports = {
  orderMoviesByYear,
};
