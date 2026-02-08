import { useState } from "react";

export default function WeatherHistory({ history, onDelete }) {
  const [selectedLog, setSelectedLog] = useState(null);

  // Fungsi untuk menutup modal
  const closeModal = () => setSelectedLog(null);

  if (!history || history.length === 0) {
    return (
      <div>
        <h2>Riwayat Pencarian</h2>
        <p style={{ color: "var(--text-muted)" }}>Belum ada data history yang tersimpan.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Riwayat Pencarian</h2>

      <div className="table-responsive">
        <table className="history-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Kota</th>
              <th>Waktu</th>
              <th>Suhu</th>
              <th>Kondisi</th>
              <th style={{ textAlign: "center" }}>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {history.map((log, index) => (
              <tr key={log._id}>
                <td>{index + 1}</td>
                <td style={{ fontWeight: "bold", color: "var(--accent)" }}>
                  {log.city?.name}
                </td>
                <td>{new Date(log.time).toLocaleString("id-ID")}</td>
                <td>{log.temperature}°C</td>
                <td>{log.weatherDescription}</td>
                <td style={{ textAlign: "center" }}>
                  {/* Tombol Detail */}
                  <button 
                    className="btn-detail" 
                    onClick={() => setSelectedLog(log)}
                  >
                    Detail
                  </button>
                  
                  {/* Tombol Hapus */}
                  <button
                    className="btn-delete"
                    onClick={() => onDelete(log._id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- MODAL START --- */}
      {selectedLog && (
        <div className="modal-overlay" onClick={closeModal}>
          {/* onClick stopPropagation agar klik di dalam kotak tidak menutup modal */}
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            
            <div className="modal-header">
              <h3>Detail Cuaca: {selectedLog.city?.name}</h3>
              <button className="close-btn" onClick={closeModal}>&times;</button>
            </div>

            <div className="weather-grid">
              {/* Kita reuse class weather-item dari index.css agar tampilannya konsisten */}
              
              <div className="weather-item">
                 <span className="label">Waktu Simpan</span>
                 <span className="value" style={{fontSize: '0.9rem'}}>
                    {new Date(selectedLog.time).toLocaleString("id-ID")}
                 </span>
              </div>

              <div className="weather-item">
                 <span className="label">Kondisi</span>
                 <span className="value" style={{color: 'var(--accent)'}}>
                    {selectedLog.weatherDescription}
                 </span>
              </div>

              <div className="weather-item">
                 <span className="label">Suhu</span>
                 <span className="value">{selectedLog.temperature} °C</span>
              </div>

              <div className="weather-item">
                 <span className="label">Terasa Seperti</span>
                 <span className="value">{selectedLog.apparentTemperature} °C</span>
              </div>

              <div className="weather-item">
                 <span className="label">Kelembapan</span>
                 <span className="value">{selectedLog.humidity} %</span>
              </div>

              <div className="weather-item">
                 <span className="label">Kecepatan Angin</span>
                 <span className="value">{selectedLog.windSpeed} km/h</span>
              </div>

              <div className="weather-item">
                 <span className="label">Arah Angin</span>
                 <span className="value">{selectedLog.windDirection}°</span>
              </div>

              <div className="weather-item">
                 <span className="label">Curah Hujan</span>
                 <span className="value">{selectedLog.precipitation} mm</span>
              </div>
              
               <div className="weather-item">
                 <span className="label">Cloud Cover</span>
                 <span className="value">{selectedLog.cloudCover} %</span>
              </div>

            </div>

            <div style={{ marginTop: '20px', textAlign: 'right' }}>
               <button className="btn" onClick={closeModal}>Tutup</button>
            </div>

          </div>
        </div>
      )}
      {/* --- MODAL END --- */}

    </div>
  );
}