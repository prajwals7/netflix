import React, { useEffect, useState } from 'react';
import axios from '../axios';
import requests from '../requests';
import mockData from '../mockData';

function Banner() {
    const [movie, setMovie] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                const request = await axios.get(requests.fetchNetflixOriginals);
                setMovie(
                    request.data.results[
                    Math.floor(Math.random() * request.data.results.length - 1)
                    ]
                );
            } catch (error) {
                console.log("Banner fetch failed, using mock data");
                const random = mockData.trending[Math.floor(Math.random() * mockData.trending.length)];
                setMovie(random);
            }
        }
        fetchData();
    }, []);

    function truncate(str, n) {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    }

    return (
        <header
            className="text-white object-contain h-[80vh] relative mb-8"
            style={{
                backgroundSize: "cover",
                backgroundImage: `url(
            "https://image.tmdb.org/t/p/original/${movie?.backdrop_path}"
        )`,
                backgroundPosition: "center center",
            }}
        >
            {/* Gradients for cinematic look */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent pointer-events-none" />

            <div className="ml-12 pt-48 h-[190px] relative z-10">
                <h1 className="text-6xl font-extrabold pb-4 drop-shadow-lg">
                    {movie?.title || movie?.name || movie?.original_name}
                </h1>

                <div className="flex space-x-4 mb-4">
                    <button className="flex items-center cursor-pointer text-black font-bold rounded-[4px] px-8 py-2 bg-white hover:bg-[#e6e6e6] transition-all duration-200">
                        <span className="mr-2">▶</span> Play
                    </button>
                    <button className="flex items-center cursor-pointer text-white font-bold rounded-[4px] px-8 py-2 bg-[rgba(109,109,110,0.7)] hover:bg-[rgba(109,109,110,0.4)] transition-all duration-200">
                        More Info
                    </button>
                </div>

                <h1 className="w-[45rem] leading-[1.3] text-lg max-w-[500px] h-[80px] drop-shadow-md">
                    {truncate(movie?.overview, 150)}
                </h1>
            </div>

            <div className="absolute bottom-0 w-full h-[7.4rem] bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        </header>
    );
}

export default Banner;
