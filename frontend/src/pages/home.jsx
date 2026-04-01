import { useEffect, useState } from "react";
import API from "../services/api";

export default function Home() {
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    API.get("/incidents")
      .then(res => setIncidents(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Incidents</h1>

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