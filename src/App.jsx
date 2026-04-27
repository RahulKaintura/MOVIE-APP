import { useState } from 'react'

import './App.css'
import { SearchBar } from './components/SearchBar'
import { MovieList } from './components/MovieList'
import { MovieDetails } from './components/MovieDetails'
import { Loader } from './components/Loader'
import {ErrorMessage} from './components/ErrorMessage'
import { Route, Routes } from 'react-router-dom'


function App() {
  const [movieQuery, setMovieQuery] = useState("")
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const API_KEY= "e1630bf5"
  const fetchMovieData=async () => {
    if(!movieQuery.trim()){
      setError("Enter a Movie name")
      return;
    }
    setLoading(true);
    setMovies(null);
    setError("");

    try {
      const movieRes = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieQuery}`)
      
      
      const movieData = await movieRes.json();
      if (movieData.Response === "False") {
        throw new Error(movieData.Error);
      }

      setMovies(movieData.Search); // array of movies


    } catch (err) {
      setError(err.message);
      
    }finally{
      setLoading(false)
    }

  }

  return (
    <Routes>
    <Route
     path='/'
     element={
      <div>
        <h1>Movie Search App</h1>
        <SearchBar onSearch={fetchMovieData} movieQuery={movieQuery} setMovieQuery={setMovieQuery}/>
        {loading && <Loader/>}
        {error && <ErrorMessage message={error}/>}
        <MovieList  movies={movies}/>
      </div>
     }
    />
    <Route
     path='/movie/:id'
     element={<MovieDetails/>}
    />
    </Routes>
  )
}

export default App
