"use client";

import { useEffect, useState } from "react";

export default function Usuarios() {
  const [dados, setDados] = useState<any[]>([]);

  async function carregarUsuarios() {
    const res = await fetch("/api/list/usuarios");
    const data = await res.json();

    // garante sempre array
    setDados(data.usuarios ?? data);
  }

  useEffect(() => {
    carregarUsuarios();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Usuários</h1>

      <button onClick={carregarUsuarios}>
        Atualizar
      </button>

      <pre>{JSON.stringify(dados, null, 2)}</pre>
    </div>
  );
}