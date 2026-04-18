'use client'
import Link from 'next/link'
import MovieCard from './MovieCard'
import type { Movie, MovieCategory } from '../movie'

type MovieCarouselProps = {
  title: string
  movies: Movie[]
  category: MovieCategory
}

function MovieCarousel({ title, movies, category }: MovieCarouselProps) {
  return (
    <section className={`movie-carousel movie-carousel--${category}`}>
      <div className="movie-carousel__overlay">
        <h2 className="movie-carousel__title">{title}</h2>

        <div className="movie-carousel__list">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default MovieCarousel