const axios = require('axios');

exports.getWeather = async (req, res) => {
  const city = req.params.city;
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey || apiKey === 'your_openweathermap_api_key_here') {
    return res.status(500).json({ message: 'Weather API key not configured on server' });
  }

  try {
    // 1. Fetch Current Weather
    const currentResponse = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    // 2. Fetch 5-Day Forecast
    const forecastResponse = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
    );

    // Process Current Weather
    const currentData = {
      city: currentResponse.data.name,
      temp: currentResponse.data.main.temp,
      feels_like: currentResponse.data.main.feels_like,
      humidity: currentResponse.data.main.humidity,
      pressure: currentResponse.data.main.pressure,
      wind_speed: currentResponse.data.wind.speed,
      visibility: currentResponse.data.visibility,
      description: currentResponse.data.weather[0].description,
      icon: currentResponse.data.weather[0].icon
    };

    // Process Forecast (OpenWeather returns every 3 hours, we want daily)
    // We can filter for approx 12:00 PM each day
    const forecastList = forecastResponse.data.list;
    const dailyForecast = [];
    
    // Group by date or just pick indices
    // Let's pick items that are at or near 12:00:00
    forecastList.forEach(item => {
      if (item.dt_txt.includes('12:00:00')) {
        dailyForecast.push({
          date: item.dt_txt,
          temp: item.main.temp,
          description: item.weather[0].description,
          icon: item.weather[0].icon
        });
      }
    });

    // If we didn't find exactly 12:00:00 for some reason, just take every 8th item
    if (dailyForecast.length === 0) {
      for (let i = 0; i < forecastList.length; i += 8) {
        const item = forecastList[i];
        dailyForecast.push({
          date: item.dt_txt,
          temp: item.main.temp,
          description: item.weather[0].description,
          icon: item.weather[0].icon
        });
      }
    }

    res.json({
      current: currentData,
      forecast: dailyForecast.slice(0, 5) // Ensure max 5 days
    });

  } catch (error) {
    console.error('Weather API Error:', error.response?.data || error.message);
    
    if (error.response?.status === 404) {
      return res.status(404).json({ message: 'City not found' });
    }
    
    res.status(500).json({ message: 'Failed to fetch weather data' });
  }
};
