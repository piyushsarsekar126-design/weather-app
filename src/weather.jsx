import ForecastCard from './forecastcard'; // Dono same folder (src/) mein hain, isliye direct ./

const WeatherCard = ({ data }) => {
  if (!data?.current || !Array.isArray(data.forecast)) {
    return null;
  }

  const { current, forecast } = data;
  const { name = 'Unknown location', main = {}, weather = [], wind = {} } = current;
  const temperature = main.temp ?? 0;
  const humidity = main.humidity !== undefined ? main.humidity : 'N/A';
  const windSpeed = wind.speed ?? 0;
  const weatherDescription = weather[0]?.description || 'Weather';
  const weatherIcon = weather[0]?.icon;
  const forecastItems = Array.isArray(forecast) ? forecast : [];

  return (
    <div className="mt-6 text-white w-full">
      {/* Current Weather Card */}
      <div className="p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-left">{name}</h2>
        
        <div className="flex items-center justify-between my-4">
          <div className="text-left">
            <h3 className="text-5xl font-extrabold tracking-tighter">{Math.round(temperature)}°C</h3>
            <p className="text-sm font-medium capitalize italic text-gray-200 mt-1">
              {weatherDescription}
            </p>
          </div>
          {weatherIcon && (
            <img 
              src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`} 
              alt={weatherDescription} 
              className="w-20 h-20 drop-shadow-lg"
            />
          )}
        </div>
        
        <div className="flex justify-between items-center border-t border-white/10 pt-4 mt-4 text-xs font-semibold uppercase text-gray-200">
          <div className="text-center w-1/2 border-r border-white/10">
            <p>Humidity</p>
            <p className="text-base font-bold text-white mt-0.5">{humidity}%</p>
          </div>
          <div className="text-center w-1/2">
            <p>Wind Speed</p>
            <p className="text-base font-bold text-white mt-0.5">{windSpeed} m/s</p>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast Grid */}
      <div className="mt-6 text-left">
        <h4 className="text-sm font-bold mb-3 pl-1 text-white/80">5-Day Forecast</h4>
        <div className="grid grid-cols-5 gap-2">
          {forecastItems.map((day, index) => (
            <ForecastCard key={index} dayData={day} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;