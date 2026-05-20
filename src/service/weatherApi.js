const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeatherData = async (city) => {
  try {
    // 1. City details aur exact country fetch karna taaki query badhiya rahe
    const geoRes = await fetch(`${GEO_URL}?name=${encodeURIComponent(city)}&count=5&language=en&format=json`);
    if (!geoRes.ok) throw new Error('City nahi mili bro');
    
    const geoData = await geoRes.json();
    
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error('City Not Found');
    }

    // Sabse best matching city, country aur state nikalna accuracy ke liye
    const { latitude, longitude, name, country } = geoData.results[0];

    // 2. Weather fetch logic - Ab hum relative_humidity_2m bhi live mangwayenge taaki dummy data na rahe
    const weatherRes = await fetch(
      `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&current=relative_humidity_2m&daily=temperature_2m_max,weathercode&timezone=auto`
    );
    if (!weatherRes.ok) throw new Error('Weather data nahi mil raha');

    const weatherData = await weatherRes.json();

    // Icons map karne ke liye helper function
    const getWeatherIcon = (code) => {
      if (code === 0) return '01d'; // Clear
      if ([1, 2, 3].includes(code)) return '02d'; // Partly Cloudy
      if ([45, 48].includes(code)) return '50d'; // Foggy
      if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return '09d'; // Rainy
      if ([71, 73, 75, 77, 85, 86].includes(code)) return '13d'; // Snowy
      if ([95, 96, 99].includes(code)) return '11d'; // Thunderstorm
      return '03d'; // Default Cloudy
    };

    // ACCURACY FIX: Har WMO code ko sahi text dena jo App.jsx ki image logic se exact match kare
    const getWeatherDescription = (code) => {
      if (code === 0) return 'clear';
      if ([1, 2, 3].includes(code)) return 'cloud';
      if ([45, 48].includes(code)) return 'mist';
      if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return 'rain';
      if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
      if ([95, 96, 99].includes(code)) return 'thunder';
      return 'cloud'; // Fallback
    };

    // Forecast data mapping (Aane wale 5 dino ke liye)
    const formattedForecast = weatherData.daily.time.slice(1, 6).map((time, index) => ({
      dt_txt: time,
      main: { temp: weatherData.daily.temperature_2m_max[index] },
      weather: [{ icon: getWeatherIcon(weatherData.daily.weathercode[index]), description: 'Forecast' }]
    }));

    // Real live humidity nikalna API se, fallback 65 agar na mile toh
    const liveHumidity = weatherData.current?.relative_humidity_2m || '65';

    return {
      current: {
        name: `${name}, ${country || ''}`, // Screen par "Mumbai, India" jaisa accurate naam dikhega
        main: { temp: weatherData.current_weather.temperature, humidity: liveHumidity }, 
        weather: [{ 
          icon: getWeatherIcon(weatherData.current_weather.weathercode), 
          description: getWeatherDescription(weatherData.current_weather.weathercode) // Ab ye 'clear', 'rain', 'thunder' jaisa clean text bhejega
        }],
        wind: { speed: weatherData.current_weather.windspeed }
      },
      forecast: formattedForecast
    };

  } catch (error) {
    console.error("Open-Meteo Error:", error);
    throw error;
  }
};