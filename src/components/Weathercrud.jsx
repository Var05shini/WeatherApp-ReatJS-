import React, { useEffect, useRef, useState } from 'react';
import './Weather.css';

const Weather = () => {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(false);
  const [favorites, setFavorites] = useState([]); 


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

      console.log(data);
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
        condition: data.weather[0].main,
        description: data.weather[0].description,
      });
    } catch (error) {
      setWeatherData(false);
      console.error("Error fetching weather data...");
    }
  };

  
  useEffect(() => {
    search("Chennai");
  }, []);

  
  const addFavorite = () => {
    if (!weatherData) return;
    const exists = favorites.some((fav) => fav.location === weatherData.location);
    if (exists) {
      alert("City already in favorites!");
      return;
    }
    setFavorites([...favorites, { ...weatherData, id: Date.now(), note: "" }]);
  };

  
  const updateFavorite = (id, newNote) => {
    setFavorites(
      favorites.map((fav) =>
        fav.id === id ? { ...fav, note: newNote } : fav
      )
    );
  };


  const deleteFavorite = (id) => {
    setFavorites(favorites.filter((fav) => fav.id !== id));
  };

  return (
    <div className="weather">
      
      <div className="search_bar">
        <input ref={inputRef} type="text" placeholder="Search city" />
        <span className="search-icon" onClick={() => search(inputRef.current.value)}>
          🔍
        </span>
      </div>

      
      {weatherData ? (
        <>
          <img
            className="weather-icon"
            src={weatherData.icon}
            alt={weatherData.condition}
          />
          <p className="description">{weatherData.description}</p>
          <p className="temperature">{weatherData.temperature}°C</p>
          <p className="location">{weatherData.location}</p>

          <div className="weather-data">
            <div className="col">
              <p className="humidity-icon">💧</p>
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <p className="wind-icon">💨</p>
              <div>
                <p>{weatherData.windSpeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>

          <button className="add-btn" onClick={addFavorite}>
              ➕ Add to Favorites
          </button>
        </>
      ) : (
        <p className="no-data">No data available</p>
      )}

      
      {favorites.length > 0 && (
        <div className="favorites">
          <h2>⭐ Favorite Cities</h2>
          <div className="favorites-list">
            {favorites.map((fav) => (
              <div key={fav.id} className="favorite-card">
                <img src={fav.icon} alt={fav.condition} className="fav-icon" />
                <div className="fav-details">
                  <p className="fav-location">{fav.location}</p>
                  <p>{fav.temperature}°C</p>
                  <p>💧 {fav.humidity}%</p>
                  <p>💨 {fav.windSpeed} km/h</p>
                  <input
                    type="text"
                    value={fav.note}
                    onChange={(e) => updateFavorite(fav.id, e.target.value)}
                    placeholder="Add a note..."
                    className="note-input"
                  />
                  <button
                    className="delete-btn"
                    onClick={() => deleteFavorite(fav.id)}
                  >
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;

