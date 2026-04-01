import { useEffect, useState } from "react";
import API from "../services/api";
import MapView from "../components/MapView";
import ChartView from "../components/ChartView";
import LocationPicker from "../components/LocationPicker";

export default function Home() {
  const [incidents, setIncidents] = useState([]);
  const [showPicker, setShowPicker] = useState(false);
  const [filter, setFilter] = useState("");

  const [form, setForm] = useState({
    type: "",
    description: "",
    latitude: "",
    longitude: "",
    date: "",
  });

  // FETCH DATA
  const fetchData = () => {
    API.get("/incidents")
      .then((res) => setIncidents(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // SUBMIT FORM
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/incidents", {
        ...form,
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
      });

      fetchData();

      // reset form
      setForm({
        type: "",
        description: "",
        latitude: "",
        longitude: "",
        date: "",
      });

      alert(" Incident added!");
    } catch (err) {
      console.error(err);
      alert(" Error adding incident");
    }
  };

  // GET USER LOCATION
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
          value={form.type}
          className="p-3 rounded bg-gray-800 border border-gray-700"
          placeholder="Type"
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        />

        <input
          value={form.description}
          className="p-3 rounded bg-gray-800 border border-gray-700"
          placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="number"
          value={form.latitude}
          className="p-3 rounded bg-gray-800 border border-gray-700"
          placeholder="Latitude"
          onChange={(e) => setForm({ ...form, latitude: e.target.value })}
        />

        <input
          type="number"
          value={form.longitude}
          className="p-3 rounded bg-gray-800 border border-gray-700"
          placeholder="Longitude"
          onChange={(e) => setForm({ ...form, longitude: e.target.value })}
        />

        {/* LOCATION BUTTON */}
        <button
          type="button"
          onClick={handleLocation}
          className="bg-green-500 hover:bg-green-600 p-3 rounded font-semibold md:col-span-2"
        >
           Use My Location
        </button>

        {/* MAP PICKER BUTTON */}
        <button
          type="button"
          onClick={() => setShowPicker(true)}
          className="bg-purple-500 hover:bg-purple-600 p-3 rounded font-semibold md:col-span-2"
        >
           Pick Location on Map
        </button>

        <input
          type="date"
          value={form.date}
          className="p-3 rounded bg-gray-800 border border-gray-700 md:col-span-2"
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <button className="md:col-span-2 bg-blue-500 hover:bg-blue-600 p-3 rounded font-semibold transition">
           Add Incident
        </button>
      </form>

      {/* LOCATION PICKER */}
      {showPicker && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
            
            <div className="bg-gray-900 p-4 rounded-lg w-[90%] md:w-[600px]">
            
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold">📍 Select Location</h2>
                <button
                onClick={() => setShowPicker(false)}
                className="text-red-400"
                >
                ✖
                </button>
            </div>

            <LocationPicker
                setForm={setForm}
                closePicker={() => setShowPicker(false)}
            />
            </div>
        </div>
        )}

      {/* CHART */}
      <ChartView incidents={incidents} />

      {/* MAP */}
      <div className="mb-6 rounded overflow-hidden">
        <MapView incidents={incidents} />
      </div>

      {/* SEARCH */}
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
              <p className="text-sm text-gray-500">
                {item.date}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}