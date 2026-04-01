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



  return (
   <div>
    <h1>Incidents</h1>

    {/* FORM */}
    <form onSubmit={handleSubmit}>
      <input placeholder="Type" onChange={e => setForm({...form, type: e.target.value})}/>
      <input placeholder="Description" onChange={e => setForm({...form, description: e.target.value})}/>
      <input type="number" placeholder="Latitude" onChange={e => setForm({...form, latitude: e.target.value})}/>
      <input type="number" placeholder="Longitude" onChange={e => setForm({...form, longitude: e.target.value})}/>
      <input type="date" onChange={e => setForm({...form, date: e.target.value})}/>
      <button type="submit">Add Incident</button>
    </form>

    {/* 🌍 MAP (ONLY ONCE) */}
    <MapView incidents={incidents} />

    {/* LIST */}
    {incidents.map((item) => (
      <div key={item.id} style={{border: "1px solid black", margin: "10px", padding: "10px"}}>
        <h3>{item.type}</h3>
        <p>{item.description}</p>
        <p>{item.latitude}, {item.longitude}</p>
        <p>{item.date}</p>
      </div>
    ))}
  </div>
    
  );
  
}