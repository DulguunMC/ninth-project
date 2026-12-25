"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

type Genre = {
  id: number;
  name: string;
};

type Cast = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
};

type MovieDetails = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  runtime: number;
  genres: Genre[];
  credits: {
    cast: Cast[];
  };
  videos: {
    results: {
      key: string;
      name: string;
      site: string;
      type: string;
    }[];
  };
};

export default function MovieDetailsPage() {
  const params = useParams<{ id: string }>();

  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getMovie = async () => {
      try {
        const response = await fetch(`/api/movie/${params.id}`);

        if (!response.ok) {
          throw new Error("Movie not found");
        }

        const data: MovieDetails = await response.json();

        setMovie(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    getMovie();
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
        Loading movie...
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white">
        <h1 className="text-3xl font-bold">Movie not found</h1>
        <Link href="/" className="mt-5 text-red-400">
          Back to homepage
        </Link>
      </div>
    );
  }

  const trailer = movie.videos.results.find(
    (video) =>
      video.site === "YouTube" && video.type === "Trailer"
  );

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Backdrop */}
      <div className="relative min-h-112.5">
        {movie.backdrop_path && (
          <Image
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.title}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
        )}

        <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/60 to-black/20" />

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 md:flex-row md:items-end">
          {/* Poster */}
          <div className="relative aspect-2/3 w-56 shrink-0 overflow-hidden rounded-xl shadow-2xl">
            {movie.poster_path && (
              <Image
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                fill
                sizes="224px"
                className="object-cover"
              />
            )}
          </div>

          {/* Details */}
          <div className="max-w-3xl">
            <Link
              href="/"
              className="mb-8 inline-block text-sm text-red-400"
            >
              ← Back to movies
            </Link>

            <h1 className="text-4xl font-extrabold md:text-6xl">
              {movie.title}
            </h1>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-zinc-300">
              <span>⭐ {movie.vote_average.toFixed(1)}/10</span>

              <span>{movie.release_date?.slice(0, 4)}</span>

              <span>{movie.runtime} min</span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full border border-zinc-700 px-3 py-1 text-xs"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <h2 className="mt-8 text-xl font-bold">Overview</h2>

            <p className="mt-3 leading-7 text-zinc-300">
              {movie.overview || "No description available."}
            </p>

            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block rounded-lg bg-red-700 px-6 py-3 font-semibold hover:bg-red-600"
              >
                ▶ Watch Trailer
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Cast */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="mb-8 text-3xl font-bold">
          Top Cast
        </h2>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
          {movie.credits.cast.slice(0, 12).map((actor) => (
            <div
              key={actor.id}
              className="overflow-hidden rounded-xl bg-zinc-900"
            >
              <div className="relative aspect-2/3">
                {actor.profile_path ? (
                  <Image
                    src={`https://image.tmdb.org/t/p/w300${actor.profile_path}`}
                    alt={actor.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 180px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                    No image
                  </div>
                )}
              </div>

              <div className="p-3">
                <p className="font-semibold">{actor.name}</p>
                <p className="mt-1 text-sm text-zinc-400">
                  {actor.character}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}