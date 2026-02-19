import React, { useEffect, useState } from 'react';

function Nav({ onSignInClick }) {
    const [show, handleShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                handleShow(true);
            } else {
                handleShow(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div className={`fixed top-0 w-full px-12 py-4 h-18 z-50 transition-all duration-500 ease-in flex justify-between items-center ${show ? "bg-[#141414]" : "bg-gradient-to-b from-[rgba(0,0,0,0.7)] to-transparent"}`}>
            <div className="flex items-center space-x-8 h-full">
                <img
                    className="w-24 object-contain cursor-pointer"
                    src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
                    alt="Netflix Logo"
                />

                {/* Navigation Links */}
                <div className="hidden lg:flex items-center space-x-5 text-sm font-light text-gray-200">
                    <span className="cursor-pointer hover:text-white transition-colors duration-200 font-bold">Home</span>
                    <span className="cursor-pointer hover:text-white transition-colors duration-200">TV Shows</span>
                    <span className="cursor-pointer hover:text-white transition-colors duration-200">Movies</span>
                    <span className="cursor-pointer hover:text-white transition-colors duration-200">New & Popular</span>
                    <span className="cursor-pointer hover:text-white transition-colors duration-200">My List</span>
                    <span className="cursor-pointer hover:text-white transition-colors duration-200">Browse by Languages</span>
                </div>
            </div>

            <div className="flex items-center space-x-5">
                <button
                    onClick={onSignInClick}
                    className="bg-[#E50914] text-white px-4 py-1.5 rounded text-sm font-bold hover:bg-[#c00811] transition-all"
                >
                    Sign In
                </button>
                <img
                    className="w-8 object-contain cursor-pointer rounded-sm"
                    src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                    alt="User Avatar"
                />
            </div>
        </div>
    );
}

export default Nav;
