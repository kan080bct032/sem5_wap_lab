async function getWeeklyWeather() {
  // API URL: daily weather code + max & min temperature for a week
  const url = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto";

  // Simplified weather categories
  const weatherMap = {
    2: "Cloudy",
    3: "Cloudy",
    61: "Rain",
    63: "Rain",
    65: "Rain",
    71: "Snow",
    73: "Snow",
    75: "Snow",
    95: "Thunderstorm",
    96: "Thunderstorm",
    99: "Thunderstorm"
  };

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Network response was not OK");

    const data = await response.json();

    const days = data.daily.time;                 // Dates
    const codes = data.daily.weathercode;         // Weather codes
    const maxTemps = data.daily.temperature_2m_max; // Max temps
    const minTemps = data.daily.temperature_2m_min; // Min temps

    const weeklyWeather = {};

    days.forEach((dateStr, i) => {
      const date = new Date(dateStr);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });

      // Average temperature for the day
      const avgTemp = ((maxTemps[i] + minTemps[i]) / 2).toFixed(1);

      // Map weather code to category
      const weather = weatherMap[codes[i]] || "Unknown";

      weeklyWeather[dayName] = { temperature: avgTemp, weather: weather };
    });

    console.log(weeklyWeather);

  } catch (error) {
    console.error("Error fetching weekly weather:", error);
  }
}

getWeeklyWeather();

