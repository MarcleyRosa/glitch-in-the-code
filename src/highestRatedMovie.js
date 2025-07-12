const movies = require("../data/movies");

const highestRatedMovie = (movies) => {
  return movies.sort((a, b) => b.avaliacao - a.avaliacao)[0];
};

module.exports = {
  highestRatedMovie,
};
