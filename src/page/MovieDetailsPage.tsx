'use client'

import { useEffect, useState } from 'react'
import { getMovieById } from '../moviesApi'
import type { Movie, MovieCategory } from '../movie'
import { useFavoritesStore, type FavoritesStore } from '../store/favoritesStore'

type Props = {
  params: {
    category: string
    id: string
  }
}

function MovieDetailsPage({ params }: Props) {
  const { id, category } = params

  const [movie, setMovie] = useState<Movie | null>(null)

  const addFavorite = useFavoritesStore((state: FavoritesStore) => state.addFavorite)
  const removeFavorite = useFavoritesStore((state: FavoritesStore) => state.removeFavorite)

  const favorite = useFavoritesStore((state: FavoritesStore) =>
    movie ? state.favorites.some((item: Movie) => item.id === movie.id) : false
  )

  useEffect(() => {
    async function loadMovie() {
      if (!id || !category) {
        return
      }

      const movieData = await getMovieById(id, category as MovieCategory)
      setMovie(movieData)
    }

    loadMovie()
  }, [id, category])

  if (!movie) {
    return <p>Loading...</p>
  }

  return (
    <section
      className={`movie-details movie-details--${movie.category}`}
      style={{
        backgroundImage: `linear-gradient(
          90deg,
          rgba(8, 8, 8, 0.96) 0%,
          rgba(8, 8, 8, 0.82) 45%,
          rgba(8, 8, 8, 0.92) 100%
        ), url(https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path})`,
      }}
    >
      <div className="movie-details__container">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="movie-details__image"
        />

        <div className="movie-details__content">
          <p className="movie-details__category">
            {movie.category === 'movies' && 'Фильм'}
            {movie.category === 'series' && 'Сериал'}
            {movie.category === 'cartoons' && 'Мультфильм'}
          </p>

          <h1 className="movie-details__title">{movie.title}</h1>

          <div className="movie-details__meta">
            <span>{movie.release_date}</span>
            <span>⭐ {movie.vote_average}</span>
          </div>

          <button
            className={`favorite-button favorite-button--${movie.category}`}
            onClick={() => {
              if (favorite) {
                removeFavorite(movie.id)
              } else {
                addFavorite(movie)
              }
            }}
          >
            {favorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          </button>

          <p className="movie-details__overview">{movie.overview}</p>
        </div>
      </div>
    </section>
  )
}

export default MovieDetailsPage