import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView({ incidents }) {

  const highRisk = {};
  
  incidents.forEach(item => {
    const key = `${item.latitude.toFixed(2)},${item.longitude.toFixed(2)}`;
    highRisk[key] = (highRisk[key] || 0) + 1;
  });

  return (
    <MapContainer center={[6.9271, 79.8612]} zoom={10} style={{ height: "400px" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {incidents.map((item) => {
        const key = `${item.latitude.toFixed(2)},${item.longitude.toFixed(2)}`;
        const isHighRisk = highRisk[key] >= 2;

        return (
          <Marker key={item.id} position={[item.latitude, item.longitude]}>
            <Popup>
              <b>{item.type}</b><br />
              {item.description}
              {isHighRisk && <p style={{ color: "red" }}>🔥 High Risk Area</p>}
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}