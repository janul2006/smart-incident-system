import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView({ incidents }) {
  return (
    <MapContainer center={[6.9271, 79.8612]} zoom={10} style={{ height: "400px", width: "100%" }}>
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {incidents.map((item) => (
        <Marker key={item.id} position={[item.latitude, item.longitude]}>
          <Popup>
            <b>{item.type}</b><br />
            {item.description}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}