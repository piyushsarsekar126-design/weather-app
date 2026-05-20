import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city); // App.jsx ke handleSearch ko call karega
      setCity("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md mx-auto">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 px-4 py-2 rounded-xl border border-white/20 bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm transition-all"
      />
      <button 
        type="submit"
        className="px-5 py-2 bg-white text-indigo-700 font-bold rounded-xl shadow-md hover:bg-opacity-90 active:scale-95 transition-all"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;