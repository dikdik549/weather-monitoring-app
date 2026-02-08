import { useState } from "react";

export default function WeatherForm({ cities, onSearch }) {
  const [selectedCity, setSelectedCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCity) return;
    onSearch(selectedCity);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <select
          className="select"
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
        >
          <option value="">-- Pilih Lokasi Kota --</option>
          {cities.map((city) => (
            <option key={city._id} value={city.name}>
              {city.name} ({city.country})
            </option>
          ))}
        </select>

        <button className="btn" type="submit">
          Cek Cuaca
        </button>
      </div>

      <span className="badge">Supported by Open-Meteo API</span>
    </form>
  );
}