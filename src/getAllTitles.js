const movies = require("../data/movies");

const getAllTitles = (movies) => {
  if (movies.length === 0) {
    return [];
  }

  if (Array.isArray(movies)) {
    const movieTitles = movies.map((movie) => movie.titulo);
    return movieTitles;
  }
};

getAllTitles(movies);

module.exports = {
  getAllTitles,
};
