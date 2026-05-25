import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    // Fetch from the Express backend
    fetch("/api/hello")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error("Failed to fetch:", err));
  }, []);

  return (
    <>
      <div className="container">{message && <p>{message}</p>}</div>
    </>
  );
}

export default App;
