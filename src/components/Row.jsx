import React, { useEffect, useState } from 'react';
import axios from '../axios';
import YouTube from 'react-youtube';
import movieTrailer from 'movie-trailer';
import mockData from '../mockData';

const base_url = "https://image.tmdb.org/t/p/w500/";
const banner_url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl, isLargeRow }) {
    const [movies, setMovies] = useState([]);
    const [trailerUrl, setTrailerUrl] = useState("");

    useEffect(() => {
        async function fetchData() {
            // If fetchUrl is undefined, don't fetch
            if (!fetchUrl) return;

            try {
                const request = await axios.get(fetchUrl);
                setMovies(request.data.results);
            } catch (error) {
                console.error("Error fetching movies for row:", title, error);
                if (isLargeRow || title === "NETFLIX ORIGINALS") {
                    setMovies(mockData.trending);
                } else {
                    setMovies(mockData.movies);
                }
            }
        }
        fetchData();
    }, [fetchUrl]);

    const opts = {
        height: "390",
        width: "100%",
        playerVars: {
            autoplay: 1,
        },
    };

    const handleClick = (movie) => {
        if (trailerUrl) {
            setTrailerUrl("");
        } else {
            movieTrailer(movie?.name || "")
                .then((url) => {
                    const urlParams = new URLSearchParams(new URL(url).search);
                    setTrailerUrl(urlParams.get("v"));
                })
                .catch((error) => console.log(error));
        }
    };

    return (
        <div className="ml-5 text-white">
            <h2 className="text-xl font-bold">{title}</h2>
            <div className="flex overflow-y-hidden overflow-x-scroll p-5 no-scrollbar scroll-smooth">
                {movies.map((movie) => (
                    ((isLargeRow && movie.poster_path) || (!isLargeRow && movie.backdrop_path)) && (
                        <img
                            key={movie.id}
                            onClick={() => handleClick(movie)}
                            onError={(e) => {
                                e.target.style.display = 'none'; // Hide broken images
                            }}
                            className={`w-full object-contain transition-transform duration-450 mr-2.5 hover:scale-108 opacity-100 cursor-pointer ${isLargeRow ? "max-h-[250px]" : "max-h-[100px]"}`}
                            src={`${isLargeRow ? base_url : base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
                            alt={movie.name || movie.title}
                        />
                    )
                ))}
            </div>
            {trailerUrl && <YouTube videoId={trailerUrl} opts={opts} />}
        </div>
    );
}

export default Row;
