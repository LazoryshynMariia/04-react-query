import type { Movie } from "../types/movie";
import axios from "axios";

axios.defaults.baseURL = "https://api.themoviedb.org/3/";
axios.defaults.headers.common["Authorization"] = `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`;
axios.defaults.headers.common["accept"] = "application/json";


interface MoviesResponse {
    results: Movie[];
    total_pages: number; 
}

export const fetchMovies = async (query: string, page: number = 1): Promise<MoviesResponse> => {
    const response = await axios.get<MoviesResponse>(
        "search/movie", {
        params: {
            query,
            include_adult: false,
            page,
        }
    });

    return response.data;
};