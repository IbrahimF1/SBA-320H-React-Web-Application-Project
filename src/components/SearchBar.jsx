import { useState } from "react";

export default function SearchBar({ setSearchTerm }) {
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    // This sends the input value back up to the HomePage state
    setSearchTerm(input);
  }

  return (
    <form onSubmit={handleSubmit} style={{ textAlign: 'center', marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="Search for a character..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          padding: '10px',
          width: '250px',
          borderRadius: '5px 0 0 5px',
          border: '1px solid #00ff00'
        }}
      />
      <button 
        type="submit" 
        style={{ 
          padding: '10px', 
          borderRadius: '0 5px 5px 0', 
          border: '1px solid #00ff00' 
        }}
      >
        Search
      </button>
    </form>
  );
}