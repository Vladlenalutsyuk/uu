import type { Movie, MovieCategory } from './movie'

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const LANGUAGE = 'ru-RU'

export async function getMoviesByCategory(
  category: MovieCategory
): Promise<Movie[]> {
  let url = ''

  if (category === 'movies') {
    url = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=${LANGUAGE}`
  }

  if (category === 'series') {
    url = `${BASE_URL}/tv/popular?api_key=${API_KEY}&language=${LANGUAGE}`
  }

  if (category === 'cartoons') {
    url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=16&language=${LANGUAGE}`
  }

  const response = await fetch(url)
  const data = await response.json()

  return data.results.map((movie: any) => ({
    id: movie.id,
    title: movie.title || movie.name,
    overview: movie.overview,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date || movie.first_air_date,
    vote_average: movie.vote_average,
    category,
  }))
}

export async function getMovieById(
  id: string,
  category: MovieCategory
): Promise<Movie> {
  let url = ''

  if (category === 'movies' || category === 'cartoons') {
    url = `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=${LANGUAGE}`
  }

  if (category === 'series') {
    url = `${BASE_URL}/tv/${id}?api_key=${API_KEY}&language=${LANGUAGE}`
  }

  const response = await fetch(url)
  const movie = await response.json()

  return {
    id: movie.id,
    title: movie.title || movie.name,
    overview: movie.overview,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date || movie.first_air_date,
    vote_average: movie.vote_average,
    category,
  }
}