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

// Component to animate marker drop
const AnimatedMarker = ({ position, children }) => {
  const map = useMap();
  const [key, setKey] = useState(0);

  useEffect(() => {
    // Center the map smoothly on the new position
    map.flyTo(position, 6, { duration: 1.5 });

    // Trigger a re-render to animate the marker
    setKey((prev) => prev + 1);
  }, [position, map]);

  return (
    <Marker
      key={key} // force re-mount to simulate "drop"
      position={position}
      eventHandlers={{
        add: (e) => {
          // bounce effect using leaflet's built-in methods
          const marker = e.target;
          marker._icon.classList.add("animate-bounce");
          setTimeout(
            () => marker._icon.classList.remove("animate-bounce"),
            700
          );
        },
      }}
    >
      {children}
    </Marker>
  );
};

const WeatherMap = ({ apiKey, coords, layer, weather }) => {
  return (
    <MapContainer
      center={coords}
      zoom={6}
      style={{ height: "100vh", width: "100vw", zIndex: 1 }}
    >
      {/* Base Map */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {/* Weather Overlay */}
      <TileLayer
        url={`https://tile.openweathermap.org/map/${layer}/{z}/{x}/{y}.png?appid=${apiKey}`}
      />

      {/* Animated Marker */}
      {weather && (
        <AnimatedMarker position={[weather.coord.lat, weather.coord.lon]}>
          <Popup>
            <strong>{weather.name}</strong> <br />
            <br />
            🌡 {weather.main.temp}°C <br />
            {weather.weather[0].description}
          </Popup>
        </AnimatedMarker>
      )}
    </MapContainer>
  );
};

export default WeatherMap;
