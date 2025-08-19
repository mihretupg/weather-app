import React, { useState } from "react";
import WeatherMap from "./WeatherMap";
import { motion, AnimatePresence } from "framer-motion";

const API_KEY = "86d971ddaadd4236fe5827af9c7f1f81"; // replace with your OpenWeatherMap API key

const layerInfo = {
  temp_new: { label: "Temperature", icon: "🌡️" },
  clouds_new: { label: "Clouds", icon: "☁️" },
  precipitation_new: { label: "Precipitation", icon: "🌧️" },
  pressure_new: { label: "Pressure", icon: "🌍" },
  wind_new: { label: "Wind", icon: "💨" },
};

const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [coords, setCoords] = useState([9.03, 38.74]);
  const [layer, setLayer] = useState("temp_new");

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      setWeather(data);

      if (data.coord) {
        setCoords([data.coord.lat, data.coord.lon]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* 🌍 Weather Map Background */}
      <div className="absolute inset-0 z-0">
        <WeatherMap
          apiKey={API_KEY}
          coords={coords}
          layer={layer}
          weather={weather}
        />
      </div>
      {/* 🔖 Floating Layer Badge */}
      <div className="absolute top-4 left-4 z-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={layer}
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.3 }}
            className="bg-black bg-opacity-60 text-white px-3 py-1 rounded-lg text-sm font-medium shadow-md"
          >
            {layerInfo[layer].icon} {layerInfo[layer].label}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 📦 Weather UI - moved to right side */}
      <div className="relative z-10 flex justify-end items-center min-h-screen px-6">
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-blue/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 text-center w-72 sm:w-96"
        >
          <h1 className="text-2xl font-bold mb-4 text-white drop-shadow-lg">
            City Weather
          </h1>

          {/* City Search */}
          <div className="flex flex-col sm:flex-row mb-4">
            <input
              type="text"
              placeholder="Enter city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="px-3 py-1 text-sm border border-gray-300 rounded sm:rounded-l sm:rounded-r-none w-full sm:w-auto"
            />
            <button
              onClick={fetchWeather}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 text-sm rounded sm:rounded-r sm:rounded-l-none mt-2 sm:mt-0"
            >
              Get Weather
            </button>
          </div>

          {/* Map Layer Selector */}
          <div className="mb-4 text-white">
            <label className="mr-2 text-sm font-medium">Map Layer:</label>
            <select
              value={layer}
              onChange={(e) => setLayer(e.target.value)}
              className="px-2 py-1 text-sm border border-gray-300 rounded text-black"
            >
              <option value="temp_new">🌡️ Temperature</option>
              <option value="clouds_new">☁️ Clouds</option>
              <option value="precipitation_new">🌧️ Precipitation</option>
              <option value="pressure_new">🌍 Pressure</option>
              <option value="wind_new">💨 Wind</option>
            </select>
          </div>

          {/* Loading/Error/Weather */}
          {loading && <p className="text-white">Loading...</p>}
          {error && <p className="text-red-400">{error}</p>}

          {weather && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-xl font-bold text-white">
                {weather.name}{" "}
                <img
                  className="inline ml-2 w-6 h-4"
                  src={`https://flagcdn.com/24x18/${weather.sys.country.toLowerCase()}.png`}
                  alt={weather.sys.country}
                />{" "}
              </h2>
              <img
                src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
                className="mx-auto"
              />
              <p className="text-lg text-white">{weather.main.temp}°C</p>
              <p className="capitalize text-gray-200">
                {weather.weather[0].description}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default WeatherApp;
