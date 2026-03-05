export default function CharCard({ char, toggleFavorite, isFavorited }) {
    return (
        <div className="card">
            <img src={char.image} alt={char.name} />
            <div className="card-info">
                <h2 className="rick-title">{char.name}</h2>
                <p><strong>Status:</strong> {char.status}</p>
                <p><strong>Species:</strong> {char.species}</p>
            </div>


            <button
                onClick={() => toggleFavorite(char)}
                style={{ backgroundColor: isFavorited ? '#ff4444' : '#00ff00' }}
            >
                {isFavorited ? "Remove Favorite" : "Add to Favorites"}
            </button>
        </div>
    );
}