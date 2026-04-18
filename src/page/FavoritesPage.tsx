'use client'

import MovieCard from '../components/MovieCard'
import { useFavoritesStore, type FavoritesStore } from '../store/favoritesStore'
import type { Movie } from '../movie'

function FavoritesPage() {
  const favorites = useFavoritesStore((state: FavoritesStore) => state.favorites)

  return (
    <div className="favorites-page">
      <h1 className="favorites-page__title">Favorites</h1>

      {favorites.length === 0 ? (
        <p className="favorites-page__empty">No favorite movies yet.</p>
      ) : (
        <div className="favorites-page__list">
          {favorites.map((movie: Movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}

export default FavoritesPage