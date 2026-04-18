'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import MovieCarousel from '../components/MovieCarousel'
import { getMoviesByCategory } from '../moviesApi'
import type { Movie } from '../movie'


function HomePage() {
    const [movies, setMovies] = useState<Movie[]>([])
    const [series, setSeries] = useState<Movie[]>([])
    const [cartoons, setCartoons] = useState<Movie[]>([])

    useEffect(() => {
        async function loadMovies() {
            const moviesData = await getMoviesByCategory('movies')
            const seriesData = await getMoviesByCategory('series')
            const cartoonsData = await getMoviesByCategory('cartoons')

            setMovies(moviesData)
            setSeries(seriesData)
            setCartoons(cartoonsData)
        }

        loadMovies()
    }, [])

    return (
        <div className="page">
            <h1 className="page-title">Смотри фильмы, сериалы и мультфильмы</h1>

            <MovieCarousel title="Фильмы" movies={movies} category="movies" />
            <MovieCarousel title="Сериалы" movies={series} category="series" />
            <MovieCarousel title="Мультфильмы" movies={cartoons} category="cartoons" />
        </div>
    )
}

export default HomePage