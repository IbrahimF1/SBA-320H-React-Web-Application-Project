import CharCard from "../components/CharCard";

export default function FavoritesPage({ favorites, toggleFavorite }) {
    return (
        <div>
            <h1 style={{ textAlign: 'center', fontSize: "3rem", textShadow: "2px 2px 5px red" }}>Favorite Characters</h1>

            <div className="home">
                {favorites.length > 0 ? (
                    favorites.map((char) => (
                        <CharCard
                            key={char.id}
                            char={char}
                            toggleFavorite={toggleFavorite}
                            isFavorited={true}
                        />
                    ))
                ) : (
                    <h2 style={{ textAlign: 'center', width: '100%' }}>
                        No favorites yet. Go back to Home and add some!
                    </h2>
                )}
            </div>
        </div>
    );
}