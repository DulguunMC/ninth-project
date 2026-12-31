import { NextResponse } from "next/server";
export async function GET () {

    const token = process.env.TMDB_token
    
    if (!token) {
        return NextResponse.json(
            {error: "TMDB token is missing"},
            {status: 500}
        );
    }

    try {
        const response = await fetch (
            "https://api.themoviedb.org/3/genre/movie/list?language=en=US",
            {
                headers: {
                    accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        if (!response.ok) {
            return NextResponse.json(
                {error: "Could not fetch movie genre"},
                {status: response.status}
            );
        }
        const data = await response.json();

        return NextResponse.json(data);
    } catch {
        return NextResponse.json(
            {error: "Something went wrong while fetching genres"},
            {status: 500 }
        );
    }
}