import { useEffect, useState } from "react";

export default function Livros() {
  const [dados, setDados] = useState([]);

  async function carregar() {
    const res = await fetch("/api/list/livros");
    const json = await res.json();
    setDados(json);
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Livros</h1>
      <button onClick={carregar}>Atualizar</button>
      <pre>{JSON.stringify(dados, null, 2)}</pre>
    </div>
  );
}