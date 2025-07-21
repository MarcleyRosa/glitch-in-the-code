const movies = require("../data/movies");

function countGenres(movies) {
  return movies.reduce((acc, movie) => {
    movie.genero.forEach((genre) => {
      if (acc[genre]) {
        acc[genre]++;
      } else {
        acc[genre] = 1;
      }
    });
    return acc;
  }, {});
}

module.exports = {
  countGenres,
};
