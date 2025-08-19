import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default Leaflet marker issue
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const AnimatedMarker = ({ position, weather }) => {
  const map = useMap();
  const [key, setKey] = useState(0);
  const [showFlag, setShowFlag] = useState(false);

  useEffect(() => {
    map.flyTo(position, 6, { duration: 1.5 });
    setKey((prev) => prev + 1);
    setShowFlag(false);
    // fade-in flag after a short delay
    const timer = setTimeout(() => setShowFlag(true), 600);
    return () => clearTimeout(timer);
  }, [position, map]);

  return (
    <Marker
      key={key}
      position={position}
      eventHandlers={{
        add: (e) => {
          const marker = e.target;
          marker._icon.classList.add("animate-bounce");
          setTimeout(
            () => marker._icon.classList.remove("animate-bounce"),
            700
          );
        },
      }}
    >
      <Popup>
        <div className="flex items-center gap-2">
          <strong>{weather.name}</strong>
          {showFlag && (
            <img
              src={`https://flagcdn.com/24x18/${weather.sys.country.toLowerCase()}.png`}
              alt={weather.sys.country}
              className="w-6 h-4 transition-opacity duration-500 opacity-100"
            />
          )}
        </div>
        🌡 {weather.main.temp}°C <br />
        {weather.weather[0].description}
      </Popup>
    </Marker>
  );
};

export default AnimatedMarker;
