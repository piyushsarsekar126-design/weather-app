import { useState } from 'react';
import { fetchWeatherData } from './service/weatherApi';
import SearchBar from './searchbar';
import WeatherCard from './weather';

const getWeatherBackgroundUrl = (description = '') => {
  const normalized = description.toLowerCase();

  if (normalized.includes('clear') || normalized.includes('sunny')) {
    return 'https://unsplash.com/photos/white-clousd-ZaCPb3xIqrg';
  }

  if (normalized.includes('thunder') || normalized.includes('storm')) {
    return 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=1600&q=80';
  }

  if (normalized.includes('rain') || normalized.includes('drizzle') || normalized.includes('shower')) {
    return 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&w=1600&q=80';
  }

  if (normalized.includes('snow') || normalized.includes('ice')) {
    return 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?auto=format&fit=crop&w=1600&q=80';
  }

  if (normalized.includes('cloud') || normalized.includes('overcast')) {
    return 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=80';
  }

  if (normalized.includes('mist') || normalized.includes('fog') || normalized.includes('haze') || normalized.includes('smoke')) {
    return 'https://images.unsplash.com/photo-1522885147691-06d859633fb8?auto=format&fit=crop&w=1600&q=80';
  }

  // Default initial background jab app khulegi (Beautiful Sky Gradient style image)
  return 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&w=1600&q=80';
};

function App() {
  const [weatherData, setWeatherData] = useState(null); 
  const [loading, setLoading] = useState(false);        
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    if (!city.trim()) return; 

    try {
      setError("");
      setLoading(true);
      setWeatherData(null); 

      const data = await fetchWeatherData(city);
      setWeatherData(data);
    } catch (err) {
      setError("Not Found!");
    } finally {
      // Yahan par 'finally' missing tha bkl agent ke code mein
      setLoading(false);
    }
  };

  const weatherDescription = weatherData?.current?.weather?.[0]?.description || '';
  // Agar weatherData nahi hai toh default image load hogi, taaki starting me blue gradient na dikhe
  const backgroundImageUrl = getWeatherBackgroundUrl(weatherDescription);
  const backgroundStyle = { backgroundImage: `url(${backgroundImageUrl})` };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
      style={backgroundStyle}
    >
      {/* Main Glassmorphism Container - Readable and clean */}
      <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 text-white shadow-2xl">
        
        <h1 className="text-4xl font-black text-center mb-6 tracking-tight drop-shadow-md">
          Weather App
        </h1>

        {/* Search Bar Component */}
        <SearchBar onSearch={handleSearch} />

        {/* Loading Spinner */}
        {loading && (
          <div className="flex justify-center items-center mt-6 gap-2">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <p className="text-rose-200 mt-6 text-center font-semibold bg-rose-500/30 py-2 px-4 rounded-xl border border-rose-500/20 text-sm">
            {error}
          </p>
        )}

        {/* Weather details aur Forecast */}
        {weatherData && (
          <WeatherCard data={weatherData} />
        )}

      </div>
    </div>
  );
}

export default App;