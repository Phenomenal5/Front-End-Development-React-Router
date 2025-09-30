import React from 'react'
import MovieCard from './MovieCard'
import { movies } from '../data'
import { Link } from 'react-router-dom'

const MovieList = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4'>
      {movies.map((movie, index) => (
        <div key={index} className="p-4">
          <Link to={`/${movie.title}`}>
            <MovieCard movie={movie} />
          </Link>
        </div>
      ))}
    </div>
  )
}

export default MovieList