const movies = require("../data/movies");

function averageRatingByGenre(genre) {
  if (!genre) return "O parâmetro é obrigatório.";
  if (typeof genre !== "string") return "O parâmetro tem que ser uma string.";
  const moviesByGenre = movies.filter((movie) => movie.genero.includes(genre));
  if (!moviesByGenre.length) return `Não há filmes do gênero ${genre}.`;
  const sum = moviesByGenre.reduce((acc, movie) => acc + movie.avaliacao, 0);
  const average = (sum / moviesByGenre.length).toFixed(2);

  return `A média de avaliação dos filmes do gênero ${genre} é ${average}.`;
}

module.exports = {
  averageRatingByGenre,
};
