import React, { useState } from 'react';
import './index.css';
import Row from './components/Row';
import requests from './requests';
import Banner from './components/Banner';
import Nav from './components/Nav';
import Login from './components/Login';

function App() {
    const [showLogin, setShowLogin] = useState(true);

    return (
        <div className="app bg-[#141414] min-h-screen text-white overflow-x-hidden pb-10">
            {showLogin ? (
                <Login onLoginComplete={() => setShowLogin(false)} />
            ) : (
                <>
                    <Nav onSignInClick={() => setShowLogin(true)} />
                    <Banner />
                    <Row
                        title="NETFLIX ORIGINALS"
                        fetchUrl={requests.fetchNetflixOriginals}
                        isLargeRow={true}
                    />
                    <Row title="Trending Now" fetchUrl={requests.fetchTrending} />
                    <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
                    <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
                    <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
                    <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
                    <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />
                    <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
                </>
            )}
        </div>
    );
}

export default App;
