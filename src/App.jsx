import React, { useState } from "react";
import Navbar from "./components/Navbar";
import WeatherApp from "./components/WeatherApp";
import Footer from "./components/Footer";
import WeatherMap from "./components/WeatherMap";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="transition-colors duration-500 bg-gray-100 dark:bg-gray-900 min-h-screen">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <WeatherApp darkMode={darkMode} />
        <WeatherMap apiKey="86d971ddaadd4236fe5827af9c7f1f81" />

        <Footer />
      </div>
    </div>
  );
};

export default App;
