import { getMovieDetails, MovieDetails } from '@/lib/omdb';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface PageProps {
  params: {
    id: string;
  };
}

export default async function MovieDetail({ params }: PageProps) {
  let movie: MovieDetails;

  try {
    movie = await getMovieDetails(params.id);
  } catch {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Link 
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 font-medium"
        >
          ← Назад к поиску
        </Link>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="md:flex">
            {/* Постер фильма */}
            <div className="md:w-1/3">
              <img
                src={movie.Poster !== 'N/A' ? movie.Poster : '/placeholder-movie.jpg'}
                alt={movie.Title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:w-2/3 p-8">
              <div className="mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                  {movie.Title} <span className="text-gray-500">({movie.Year})</span>
                </h1>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    {movie.Rated}
                  </span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {movie.Runtime}
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                    {movie.Genre}
                  </span>
                </div>
              </div>

              {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Рейтинги</h3>
                  <div className="flex items-center gap-4">
                    <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg">
                      <span className="font-bold text-xl">⭐ {movie.imdbRating}</span>
                      <span className="text-sm ml-1">/10 IMDb</span>
                    </div>
                    {movie.Metascore && movie.Metascore !== 'N/A' && (
                      <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg">
                        <span className="font-bold text-xl">{movie.Metascore}</span>
                        <span className="text-sm ml-1">Metascore</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">РЕЛИЗ</h3>
                  <p className="text-lg font-medium">{movie.Released}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">РЕЖИССЁР</h3>
                  <p className="text-lg font-medium">{movie.Director}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">АКТЁРЫ</h3>
                  <p className="text-lg font-medium">{movie.Actors}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">ЯЗЫК</h3>
                  <p className="text-lg font-medium">{movie.Language}</p>
                </div>
              </div>

              {movie.Plot && movie.Plot !== 'N/A' && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Сюжет</h3>
                  <p className="text-gray-700 leading-relaxed">{movie.Plot}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                  <div>
                    <span className="font-semibold">Сборы:</span> {movie.BoxOffice}
                  </div>
                )}
                {movie.Production && movie.Production !== 'N/A' && (
                  <div>
                    <span className="font-semibold">Производство:</span> {movie.Production}
                  </div>
                )}
                {movie.Awards && movie.Awards !== 'N/A' && (
                  <div className="md:col-span-2">
                    <span className="font-semibold">Награды:</span> {movie.Awards}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}