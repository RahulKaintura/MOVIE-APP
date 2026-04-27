import React from 'react'
import { MovieCard } from './MovieCard';

export const MovieList = ({movies}) => {
  if(!movies || movies.length == 0){
    return <p>No movies</p>;
  }
  return (
    <div className="movie-list">
      {movies.map((movie)=>(
        <MovieCard key={movie.imbdID} movie={movie}/>
      ))}
    </div>
  )
}
