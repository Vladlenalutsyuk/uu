'use client'

import Link from 'next/link'
import type { Movie } from '../movie'

type MovieCardProps = {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/movie/${movie.category}/${movie.id}`} className="movie-card">
      <div className="movie-card__poster">
        <img
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          alt={movie.title}
          className="movie-card__image"
        />
      </div>

      <h3 className="movie-card__title">{movie.title}</h3>
      <p className="movie-card__date">{movie.release_date}</p>
      <p className="movie-card__rating">⭐ {movie.vote_average}</p>
    </Link>
  )
}

export default MovieCard