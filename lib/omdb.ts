const API_URL = 'https://www.omdbapi.com/';

export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

export interface MovieDetails extends Movie {
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Ratings: { Source: string; Value: string }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  BoxOffice: string;
  Production: string;
  Website: string;
  Response: string;
}

export interface SearchResult {
  Search: Movie[];
  totalResults: string;
  Response: string;
  Error?: string;
}

export async function searchMovies(query: string, page: number = 1): Promise<SearchResult> {
  const response = await fetch(
    `${API_URL}?s=${encodeURIComponent(query)}&page=${page}&apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}`
  );
  
  if (!response.ok) {
    throw new Error('Ошибка при поиске фильмов');
  }
  
  const data = await response.json();
  
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Фильмы не найдены');
  }
  
  return data;
}

export async function getMovieDetails(id: string): Promise<MovieDetails> {
  const response = await fetch(
    `${API_URL}?i=${id}&apikey=${process.env.NEXT_PUBLIC_OMDB_API_KEY}`
  );
  
  if (!response.ok) {
    throw new Error('Ошибка при загрузке деталей фильма');
  }
  
  const data = await response.json();
  
  if (data.Response === 'False') {
    throw new Error(data.Error || 'Фильм не найден');
  }
  
  return data;
}