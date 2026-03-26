import { useState } from "react";

export default function Devolver() {
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");

  async function devolver() {
    const res = await fetch("/api/devolver", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ emprestimoId: id }),
    });

    const json = await res.json();
    setMsg(JSON.stringify(json, null, 2));
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Devolver</h1>

      <input
        placeholder="ID empréstimo"
        onChange={(e) => setId(e.target.value)}
      />

      <br /><br />

      <button onClick={devolver}>Devolver</button>

      <pre>{msg}</pre>
    </div>
  );
}