export default function WeatherCard({ weatherData }) {
  if (!weatherData) {
    return (
      <div style={{ textAlign: "center", padding: "20px", color: "#94a3b8" }}>
        <h2>Current Weather</h2>
        <p>Silakan pilih kota di atas untuk melihat detail cuaca.</p>
      </div>
    );
  }

  const { location, currentWeather } = weatherData;

  return (
    <div>
      {/* Header Lokasi */}
      <div className="weather-header">
        <h2>{location.city}, {location.country}</h2>
        <div className="highlight-temp">{currentWeather.temperature}°C</div>
        <p style={{ color: "var(--accent)" }}>{currentWeather.weatherDescription}</p>
      </div>

      {/* Grid Informasi Detail */}
      <div className="weather-grid">
        <div className="weather-item">
            <span className="label">Terasa Seperti</span>
            <span className="value">{currentWeather.apparentTemperature} °C</span>
        </div>
        <div className="weather-item">
            <span className="label">Kelembapan</span>
            <span className="value">{currentWeather.humidity} %</span>
        </div>
        <div className="weather-item">
            <span className="label">Angin</span>
            <span className="value">{currentWeather.windSpeed} km/h</span>
        </div>
        <div className="weather-item">
            <span className="label">Arah Angin</span>
            <span className="value">{currentWeather.windDirection}°</span>
        </div>
        <div className="weather-item">
            <span className="label">Curah Hujan</span>
            <span className="value">{currentWeather.precipitation} mm</span>
        </div>
        <div className="weather-item">
            <span className="label">Awan</span>
            <span className="value">{currentWeather.cloudCover} %</span>
        </div>
         <div className="weather-item">
            <span className="label">Elevasi</span>
            <span className="value">{location.elevation} m</span>
        </div>
         <div className="weather-item">
            <span className="label">Timezone</span>
            <span className="value" style={{fontSize: '0.9rem'}}>{location.timezone}</span>
        </div>
      </div>

      {/* Footer Update */}
      <div className="last-update">
        Update Terakhir: {new Date(currentWeather.updatedAt).toLocaleString("id-ID")}
        <br />
        Koordinat: {location.latitude}, {location.longitude}
      </div>
    </div>
  );
}