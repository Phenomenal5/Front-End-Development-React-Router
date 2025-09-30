import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { movies } from '../data'

const MovieTrailer = () => {
  const { title } = useParams();
  // Find the movie by title from the movies array
  const movie = movies.find(mov => mov.title === title);

  return (
    <div className='p-4 max-w-3xl mx-auto bg-white rounded-md shadow-md'>
      <h2 className="text-2xl font-bold">{movie.title}</h2>
      {/* Movie Trailer */}
      <iframe
        width="560"
        height="315"
        src={movie.trailer}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className='my-4 w-full h-64 md:h-96'
      ></iframe>
      <p className="text-gray-600">{movie.description}</p>
      {/* Movie Details */}
      <Link to="/" className="text-blue-500 hover:underline">Back to Home</Link>
    </div>
  )
}

export default MovieTrailer