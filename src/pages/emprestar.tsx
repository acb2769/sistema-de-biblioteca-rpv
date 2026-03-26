"use client";

import { useState } from "react";

export default function Emprestar() {

  const [usuarioId, setUsuarioId] = useState("");
  const [livroId, setLivroId] = useState("");
  const [mensagem, setMensagem] = useState("");

  async function realizarEmprestimo(e: any) {
    e.preventDefault();

    const response = await fetch("/api/emprestar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        usuarioId: usuarioId,
        livrosIds: [livroId],
        dataEmprestimo: new Date().toISOString()
      })
    });

    const data = await response.json();
    setMensagem(data.mensagem);
  }

  return (
    <div>
      <h2>Emprestar Livro</h2>

      <form onSubmit={realizarEmprestimo}>
        
        <input
          placeholder="ID do Usuário"
          value={usuarioId}
          onChange={(e) => setUsuarioId(e.target.value)}
        />

        <br /><br />

        <input
          placeholder="ID do Livro"
          value={livroId}
          onChange={(e) => setLivroId(e.target.value)}
        />

        <br /><br />

        <button type="submit">Emprestar</button>

      </form>

      <p>{mensagem}</p>
    </div>
  );
}