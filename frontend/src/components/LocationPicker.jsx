import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function FlyToLocation({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 15, { duration: 1.5 });
    }
  }, [position]);

  return null;
}

function LocationMarker({ setForm, closePicker }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;

      setPosition([lat, lng]);

      setForm((prev) => ({
        ...prev,
        latitude: lat,
        longitude: lng,
      }));

      // auto close after selection
      setTimeout(() => {
        closePicker();
      }, 600);
    },
  });

  return (
    <>
      {position && <Marker position={position} />}
      <FlyToLocation position={position} />
    </>
  );
}

export default function LocationPicker({ setForm, closePicker }) {
  const [userLocation, setUserLocation] = useState([6.9271, 79.8612]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation([pos.coords.latitude, pos.coords.longitude]);
      },
      () => {
        console.log("Using default location");
      }
    );
  }, []);

  return (
    <MapContainer
      center={userLocation}
      zoom={15}
      style={{ height: "400px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <LocationMarker setForm={setForm} closePicker={closePicker} />
    </MapContainer>
  );
}