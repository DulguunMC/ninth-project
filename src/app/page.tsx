"use client";
import { useEffect, useState } from "react";
import { ThemeProvider } from "./components/theme-provider"
import Moviehomepage from "@/app/components/moviehomepage"
import { Moviecard } from "@/app/components/MovieCard"
import { Movie } from "@/types/movietypes"
import { Genre } from "@/types/genretypes"

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);

  useEffect(() => {
    const getMovies = async () => {
      const options = {
      method: 'GET',
      headers: {
      accept: 'application/json',
      Authorization: 
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMDg3NGI5MDkyNzBiMjZmZmJiMmE3YjdlODY4MzllNSIsIm5iZiI6MTc5Nzk5NTMxOC4yNjgsInN1YiI6IjZiMmIzYjM2NWYxZjljZmVmNDUyZmVkZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.A3DFAi_J6Uj6VY3AigrQMDLeDQTt8b5fJeTHtjEoYdo"
  },
 };
const movieData = await fetch(
  "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1", options
).then(res => res.json());

 console.log("MOVIE DATA", movieData);

 setMovies(movieData.results)
 const genreData = await fetch(
  "https://api.themoviedb.org/3/genre/movie/list?language=en-US",
  options
 ).then(res => res.json());
 setGenres(genreData.genres);
};
   getMovies();
  }, []) ;
  return (
    <div className="gap-4 flex-col">
      <ThemeProvider/>
      <Moviehomepage />
      <div className="grid grid-cols-5 gap-4">
      {movies.map((movie) => {
        return <Moviecard 
        key={movie.id}
        movie={movie}
        genres={genres}
         />;
      })}
    </div>
    </div>
  )

}
