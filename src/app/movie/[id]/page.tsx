"use client"
import { useEffect, useState} from "react"
import { Movie } from "@/types/movietypes"
import { useParams } from "next/navigation"
import { screenings } from "@/types/screenings"
import { Trailerdialog } from "@/app/components/Trailerdialog"
import { Booking } from "./booking"


export default function MovieDetails() {
    const params = useParams();
    const id = params.id;

    const [movie, setMovie] = useState<Movie | null>(null);
    const [selectedDate, setSelectedDate ] = useState("All dates");
    const [trailer, setTrailer] = useState("");
    const filteredScreenings = screenings.filter((screening) => {
        return (
            screening.movieId === Number(id) && 
            (selectedDate === "All halls" ||
            screening.hall === selectedDate)
        );
    });
    useEffect (() => {
         const getMovie = async () => {
      const options = {
      method: 'GET',
      headers: {
      accept: 'application/json',
      Authorization: 
      `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMDg3NGI5MDkyNzBiMjZmZmJiMmE3YjdlODY4MzllNSIsIm5iZiI6MTc5Nzk5NTMxOC4yNjgsInN1YiI6IjZiMmIzYjM2NWYxZjljZmVmNDUyZmVkZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.A3DFAi_J6Uj6VY3AigrQMDLeDQTt8b5fJeTHtjEoYdo`
  },
 };
const response = await fetch(
  `https://api.themoviedb.org/3/movie/${id}?language=en-US`, options
);
const trailerData = await fetch(
    `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options
).then((res) => res.json());
const foundTrailer = trailerData.results.find(
    (trailer: { type: string }) => trailer.type === "Trailer"
);

setTrailer(foundTrailer);
console.log("MOVIE DETAIL DATA", getMovie)
const data = await response.json();
console.log("Movie details:", data);
setMovie(data)
};
   getMovie();
  }, [id]) ;
  if (!movie) {
    return <p>Loading movie ...</p>;
  }
  return (
    <main className="min-h-screen p-10 bg-background text-foreground">
        <div className="flex flex-row gap-5">
            <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-64 rounded-lg h-full object-cover"/>
        <div className="flex flex-col gap-10">
            <h1 className="text-7xl font-bold mt-5">{movie.title}</h1>
            <p className="mt-3 text-muted-foreground text-xl">{movie.overview}</p>
            <div className="flex flex-row gap-5">
                <p>⭐️ Rating: {movie.vote_average?.toFixed(1)} / 10</p>
            <p>Votes: {movie.vote_count}</p>
            <p>Release date: {movie.release_date}</p>
            </div>
            <Trailerdialog trailer={trailer}/>
        </div>
        </div>
        <div className="mt-5 flex flex-col gap-3">
            <div className="mt-10">
                <h2 className="text-2xl font-bold mb-5">Select a Date</h2>
                <div className="flex gap-3 flex-wrap">{["JAN 1", "JAN 2", "JAN 3", "JAN 4", "JAN 5"].map((date) => (
                    <button
                    key={date}
                    onClick={() => setSelectedDate(
                        date === "All dates" ? "All dates" : date
                    )}
                    className={`border rounded-md px-5 py-2 &{
                        selectedHall === (date === "All dates" ? "All dates" : date) ? "bg-primary text-primary-foreground" : "bg-background text-foreground"}`}>
                            {date === "All dates" ? date: `${date}`}
                        </button>
                ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                    {filteredScreenings.map((screening, index) => (
                        <div key={index} className="border rounded-md p-4">
                            <p className="font-semibold">Hall {screening.hall}</p>
                            <p className="text-muted-foreground">{screening.time}</p>
                        </div>
                    ))}
                    {filteredScreenings.length === 0 && (
                        <p className="text-muted-foreground">No screenings available.</p>
                    )}
                </div>
                <Booking/>

            </div>
        </div>
    </main>

  )
    
}