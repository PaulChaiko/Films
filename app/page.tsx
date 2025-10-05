'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { searchMovies, Movie } from '@/lib/omdb';

export default function Home() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');

    try {
      const result = await searchMovies(query);
      setMovies(result.Search || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла ошибка');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = (imdbID: string) => {
    router.push(`/movie/${imdbID}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            🎬 FilmFinder
          </h1>
          <p className="text-xl text-gray-600">
            Найдите любой фильм в базе данных OMDB
          </p>
        </div>

        <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-2 flex items-center">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Введите название фильма..."
              className="flex-1 px-6 py-4 text-lg border-0 focus:outline-none focus:ring-0 rounded-2xl"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-indigo-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ml-2"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Поиск...
                </div>
              ) : (
                '🔍 Найти'
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl text-center">
              ⚠️ {error}
            </div>
          </div>
        )}

        {movies.length > 0 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
              Найдено фильмов: {movies.length}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <div
                  key={movie.imdbID}
                  onClick={() => handleMovieClick(movie.imdbID)}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
                >
                  <div className="relative overflow-hidden bg-gray-200">
                    <img
                      src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.jpg'}
                      alt={movie.Title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded-lg text-sm">
                      {movie.Type === 'movie' ? '🎬 Фильм' : '📺 Сериал'}
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {movie.Title}
                    </h3>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span className="flex items-center">
                        📅 {movie.Year}
                      </span>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                        {movie.Type}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}