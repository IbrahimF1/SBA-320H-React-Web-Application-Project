import { useState, useEffect } from "react";
import axios from "axios";
import CharCard from "../components/CharCard";
import SearchBar from "../components/SearchBar";

export default function HomePage({ favorites, toggleFavorite }) {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");


    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    // Reset page to 1 whenever a new search is performed
    useEffect(() => {
        setPage(1);
    }, [searchTerm]);

    useEffect(() => {
        async function getCharacters() {
            setLoading(true);
            try {
                // We include both 'name' and 'page' in the query
                const res = await axios.get(
                    `https://rickandmortyapi.com/api/character/?page=${page}&name=${searchTerm}`
                );

                setCharacters(res.data.results);
                // The API returns the total number of pages in the 'info' object
                setTotalPages(res.data.info.pages);
            } catch (error) {
                console.error("No characters found", error);
                setCharacters([]);
                setTotalPages(0);
            } finally {
                setLoading(false);
            }
        }

        getCharacters();
    }, [searchTerm, page]); // Re-run if searchTerm OR page changes

    return (
        <div>
            <h1 style={{ textAlign: 'center', fontSize: "3rem", textShadow: "2px 2px 5px red" }}>Rick and Morty Characters</h1>

            <SearchBar setSearchTerm={setSearchTerm} />



            {loading ? (
                <h2 style={{ textAlign: 'center' }}>Scanning Multiverse...</h2>
            ) : (
                <div className="home">
                    {characters.map((char) => (
                        <CharCard
                            key={char.id}
                            char={char}
                            toggleFavorite={toggleFavorite}
                            isFavorited={favorites.some(fav => fav.id === char.id)}
                        />
                    ))}
                </div>
            )}
            {/* Pagination Controls */}
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    style={{ margin: '0 10px', opacity: page === 1 ? 0.5 : 1 }}
                >
                    Previous
                </button>

                <span style={{ color: 'white' }}>Page {page} of {totalPages || 1}</span>

                <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                    style={{ margin: '0 10px', opacity: page === totalPages ? 0.5 : 1 }}
                >
                    Next
                </button>
            </div>
        </div>
    );
}