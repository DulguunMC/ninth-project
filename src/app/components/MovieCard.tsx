import { Movie } from "@/types/movietypes"

export const Moviecard = ({ movie }: {movie: Movie }) => {
    return (
        <div>
            <h1>{movie.title}</h1>
            <img src="{`https://image.tmdb.org/t/p/w500${movie.poster_path}`}" alt="{movie.title}"/>
    
        </div>
    )
}
