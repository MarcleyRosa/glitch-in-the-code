const movies = require("../data/movies");

const getAllTitles = (movies) => {
  return movies.map((movie) => movie.titulo);
};

module.exports = {
  getAllTitles,
};
