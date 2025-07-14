const movies = require("../data/movies");

function categorizeMovies(movies, details = true) {
  const categorizedMovies = {}

  for (const movie of movies) {
    const movieGenres = Array.isArray(movie.genero) ? movie.genero : [];

    for (const genre of movieGenres) {
      if (!categorizedMovies[genre]) {
        categorizedMovies[genre] = [];
      }

      if (details) {
        categorizedMovies[genre].push({
          anoLancamento: movie.anoLancamento,
          avaliacao: movie.avaliacao,
          diretor: movie.diretor,
          id: movie.id,
          titulo: movie.titulo
        });
      } else {
        categorizedMovies[genre].push(movie.titulo);
      }
    }
  }

  for (const genre in categorizedMovies) {
    if (details) {
      categorizedMovies[genre].sort((a, b) => a.titulo.localeCompare(b.titulo));
    } else {
      categorizedMovies[genre].sort((a, b) => a.localeCompare(b));
    }
  }

  return categorizedMovies;
}

module.exports = {
  categorizeMovies
}