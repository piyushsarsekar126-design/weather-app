const ForecastCard = ({ dayData }) => {
  if (!dayData) return null;

  const { dt_txt, main = {}, weather = [] } = dayData;
  const dayName = dt_txt
    ? new Date(dt_txt).toLocaleDateString('en-US', { weekday: 'short' })
    : 'N/A';
  const temp = main.temp ?? 0;
  const icon = weather[0]?.icon;
  const description = weather[0]?.description || 'Forecast';

  return (
    <div className="flex flex-col items-center bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/10 text-white min-w-[70px] shadow-sm">
      <p className="text-sm font-semibold text-gray-200">{dayName}</p>
      {icon && (
        <img 
          src={`https://openweathermap.org/img/wn/${icon}.png`} 
          alt={description}
          className="w-10 h-10 my-1 drop-shadow-md"
        />
      )}
      <p className="text-base font-bold">{Math.round(temp)}°C</p>
    </div>
  );
};

export default ForecastCard;