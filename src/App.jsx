import { useState } from "react";
import { Routes, Route } from 'react-router-dom';
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import FavoritesPage from "./pages/FavoritesPage";
import "./App.css";

function App() {
  const [favorites, setFavorites] = useState([]);

  function toggleFavorite(char) {
    const isFavorited = favorites.some((fav) => fav.id === char.id);

    if (isFavorited) {
      // Remove from list
      setFavorites(favorites.filter((fav) => fav.id !== char.id));
    } else {
      // Add to list
      setFavorites([...favorites, char]);
    }
  }

  return (
    <>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={<HomePage favorites={favorites} toggleFavorite={toggleFavorite} />}
        />
        <Route
          path="/favorites"
          element={<FavoritesPage favorites={favorites} toggleFavorite={toggleFavorite} />}
        />
        <Route path="*" element={<h1>404: Dimension Not Found</h1>} />
      </Routes>
    </>
  );
}

export default App;