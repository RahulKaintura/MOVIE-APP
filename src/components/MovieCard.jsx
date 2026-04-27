import React from 'react'
import { Link } from 'react-router-dom';

export const MovieCard = ({movie}) => {
  const {Title, Year,Poster,Type,imdbID}= movie;

  const validPoster= Poster!=="N/A"? Poster:"https://via.placeholder.com/300x450?text=No+Image";

  return (
    <Link to={`/movie/${imdbID}`} className="movie-card">
      <img src={validPoster} 
      alt={Title}
      className='movie-poster' 
      />

      <div className="movie-info">
        <h3>{Title}</h3>
        <p>{Year}</p>
        <span className='movie-type'>{Type}</span>
      </div>

    </Link>
      
    
  )
}
