import { useEffect, useState } from "react";
import API from "../services/api";
import MapView from "../components/MapView";

export default function Home() {
  const [incidents, setIncidents] = useState([]);
  const [form, setForm] = useState({
    type: "",
    description: "",
    latitude: "",
    longitude: "",
    date: "",
  });

  const fetchData = () => {
    API.get("/incidents")
      .then(res => setIncidents(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/incidents", form);
    fetchData(); // refresh list
  };


  // added high risk area logic
  const [filter, setFilter] = useState("");

  const getHighRiskAreas = () => {
  const counts = {};

  incidents.forEach((item) => {
    const key = `${item.latitude.toFixed(2)},${item.longitude.toFixed(2)}`;
    counts[key] = (counts[key] || 0) + 1;
  });

  return Object.entries(counts)
    .filter(([_, count]) => count >= 2)
    .map(([location]) => {
      const [lat, lng] = location.split(",");
      return { lat: parseFloat(lat), lng: parseFloat(lng) };
    });
};

// handle user location
const handleLocation = () => {
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      console.log("Location:", pos.coords);

      setForm((prev) => ({
        ...prev,
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      }));
    },
    (err) => {
      alert("Location permission denied ❌");
      console.error(err);
    }
  );
};



return (
  <div className="min-h-screen bg-gray-900 text-white p-6">
    <h1 className="text-3xl font-bold mb-6 text-center">
       Smart Incident Dashboard
    </h1>

    {/* FORM */}
    <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4 mb-6">
        
      <input
        className="p-3 rounded bg-gray-800 border border-gray-700"
        placeholder="Type"
        onChange={e => setForm({ ...form, type: e.target.value })}
      />

      <input
        className="p-3 rounded bg-gray-800 border border-gray-700"
        placeholder="Description"
        onChange={e => setForm({ ...form, description: e.target.value })}
      />

      <input
        type="number"
        value={form.latitude}
        className="p-3 rounded bg-gray-800 border border-gray-700"
        placeholder="Latitude"
        onChange={e => setForm({ ...form, latitude: e.target.value })}
      />

      <input
        type="number"
        value={form.longitude}
        className="p-3 rounded bg-gray-800 border border-gray-700"
        placeholder="Longitude"
        onChange={e => setForm({ ...form, longitude: e.target.value })}
      />
      <button
        type="button"
        className="bg-green-500 p-2 rounded"
        onClick={() => {
            navigator.geolocation.getCurrentPosition((pos) => {
            setForm({
                ...form,
                latitude: pos.coords.latitude,
                longitude: pos.coords.longitude,
            });
            });
        }}
        >
         Use My Location
</button>

      <input
        type="date"
        className="p-3 rounded bg-gray-800 border border-gray-700 md:col-span-2"
        onChange={e => setForm({ ...form, date: e.target.value })}
      />

      <button className="md:col-span-2 bg-blue-500 hover:bg-blue-600 p-3 rounded font-semibold transition">
         Add Incident
      </button>
      
    </form>

    {/* MAP */}
    <div className="mb-6 rounded overflow-hidden">
      <MapView incidents={incidents} />
    </div>

    <input
        className="p-3 rounded bg-gray-800 border border-gray-700 mb-4 w-full"
        placeholder="Search by type (e.g. Accident)"
        onChange={(e) => setFilter(e.target.value)}
    />

    {/* LIST */}

    <div className="grid md:grid-cols-2 gap-4">
      {incidents
        .filter((item) =>
            item.type.toLowerCase().includes(filter.toLowerCase())
        )
        .map((item) => (
        <div
          key={item.id}
          className="bg-gray-800 p-4 rounded shadow hover:scale-[1.02] transition"
        >
          <h3 className="text-xl font-semibold text-blue-400">
            {item.type}
          </h3>
          <p className="text-gray-300">{item.description}</p>
          <p className="text-sm text-gray-400">
             {item.latitude}, {item.longitude}
          </p>
          <p className="text-sm text-gray-500"> {item.date}</p>
        </div>
      ))}
    </div>
  </div>
);
  
}