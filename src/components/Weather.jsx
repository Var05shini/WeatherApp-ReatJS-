import React, { useEffect, useRef, useState } from 'react';
import './Weather.css';

const Weather = () => {
  const inputref = useRef();
  const [weatherdata, setweatherdata] = useState(false);

  const search = async (city) => {
    if (city === "") {
      alert("Enter city name");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
        import.meta.env.VITE_WEATHER_API_KEY
      }`;

      const response = await fetch(url);
      const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        return;
      }

      setweatherdata({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
        condition: data.weather[0].main,
        description: data.weather[0].description, 
      });
    } catch (error) {
      setweatherdata(false);
      console.error("Error fetching weather data...");
    }
  };

  useEffect(() => {
    search("Chennai");
  }, []);

  return (
    <div className="weather">
      <div className="search_bar">
        <input ref={inputref} type="text" placeholder="Search" />
        <span
          className="search-icon"
          onClick={() => search(inputref.current.value)}
        >
          🔍
        </span>
      </div>

      {weatherdata ? (
        <>
          <img
            className="weather-icon"
            src={weatherdata.icon}
            alt={weatherdata.condition}
          />
          <p className="description">{weatherdata.description}</p>
          <p className="temperature">{weatherdata.temperature}&deg;C</p>
          <p className="location">{weatherdata.location}</p>
          

          <div className="weather-data">
            <div className="col">
              <p className="humidity-icon">💧</p>
              <div>
                <p>{weatherdata.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <p className="wind-icon">💨</p>
              <div>
                <p>{weatherdata.windSpeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
};

export default Weather;
