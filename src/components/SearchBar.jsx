import React,{useState} from 'react'

export const SearchBar = ({onSearch,movieQuery,setMovieQuery}) => {
  return (
    <div>
        <input
        type='text'
        value={movieQuery}
        onChange={(e)=>setMovieQuery(e.target.value)}
        placeholder='Enter movie name'
        />
        <button onClick={onSearch}>search</button>
    </div>
  )
}
