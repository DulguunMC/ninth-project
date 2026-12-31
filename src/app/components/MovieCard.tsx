import { Movie } from "@/types/movietypes"
import Link from "next/link"
import { Genre } from "@/types/genretypes";

export const Moviecard = ({ movie, genres  }: {movie: Movie; genres: Genre[] }) => {
    return (
        <Link href={`/movie/${movie.id}`}>
            <div className="flex flex-col flex-wrap border rounded-lg overflow-hidden hover:scale-105 transition max-h-200">
            <img className="w-full h-full object-cover" src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}/>
            <h1 className="flex justify-center p-2 text-center">{movie.title}</h1>
            <p className="text-center text-sm text-muted-foreground pb-2">
                {movie.genre_ids.map((id) => genres.find((genre) => genre.id === id)?.name).filter(Boolean).join(" · ")}
            </p>
            <p className="text-center text-sm text-muted-foreground pb-2">⭐️ {movie.vote_average.toFixed(1)} / 10</p>
        </div>
        </Link>
    );
};
