export function parseWeather(data) {
  if (!data || data.cod !== 200) return null;

  return {
    name: data.name,
    temp: data.main.temp,
    description: data.weather[0].description,
    icon: data.weather[0].icon
  };
}
