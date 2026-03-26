import { useEffect, useState } from "react";

/* ================= TIPOS ================= */

type Usuario = {
  id: string;
  nome: string;
};

type Livro = {
  id: string;
  titulo: string;
  quantidade: number;
  qtdEmprestados: number;
};

type Emprestimo = {
  id: string;
  usuarioId: string;
  livrosIds: string[];
  status: string;
};

/* ========================================= */

export default function Home() {

  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [livros, setLivros] = useState<Livro[]>([]);
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);

  // FORM USUARIO
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  // FORM LIVRO
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [genero, setGenero] = useState("");
  const [quantidade, setQuantidade] = useState("");

  const [usuarioSelecionado, setUsuarioSelecionado] = useState("");
  const [livroSelecionado, setLivroSelecionado] = useState("");

  /* ================= CARREGAR ================= */

  async function carregarDados() {
    const u = await fetch("/api/list/usuarios").then(r => r.json());
    const l = await fetch("/api/list/livros").then(r => r.json());
    const e = await fetch("/api/list/emprestimos").then(r => r.json());

    setUsuarios(u.usuarios ?? []);
    setLivros(l.livros ?? []);
    setEmprestimos(e.emprestimos ?? []);
  }

  useEffect(() => {
    carregarDados();
  }, []);

  /* ================= CRIAR USUARIO ================= */

  async function criarUsuario() {

    const res = await fetch("/api/create/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email, telefone })
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Usuário criado!");
      setNome("");
      setEmail("");
      setTelefone("");
      carregarDados();
    } else {
      alert(data.mensagem);
    }
  }

  /* ================= CRIAR LIVRO ================= */

  async function criarLivro() {

    const res = await fetch("/api/create/livros", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo,
        autor,
        genero,
        quantidade: Number(quantidade)
      })
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Livro criado!");
      setTitulo("");
      setAutor("");
      setGenero("");
      setQuantidade("");
      carregarDados();
    } else {
      alert(data.mensagem);
    }
  }

  /* ================= EMPRESTAR ================= */

  async function emprestar() {

    const res = await fetch("/api/emprestar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usuarioId: usuarioSelecionado,
        livrosIds: [livroSelecionado],
        dataEmprestimo: new Date().toISOString().split("T")[0]
      })
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Empréstimo realizado!");
      carregarDados();
    } else {
      alert(data.mensagem);
    }
  }

  /* ================= DEVOLVER ================= */

  async function devolver(emp: Emprestimo) {

    const res = await fetch("/api/devolver", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        emprestimoId: emp.id,
        livrosIds: emp.livrosIds
      })
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Devolvido!");
      carregarDados();
    } else {
      alert(data.mensagem);
    }
  }

  const nomeUsuario = (id: string) =>
    usuarios.find(u => u.id === id)?.nome || "";

  const nomeLivro = (id: string) =>
    livros.find(l => l.id === id)?.titulo || "";

  /* ================= UI ================= */

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>

      <h1>📚 Sistema Biblioteca</h1>

      {/* ================= USUARIO ================= */}
      <h2>👤 Criar Usuário</h2>

      <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} /><br/>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br/>
      <input placeholder="Telefone" value={telefone} onChange={e => setTelefone(e.target.value)} /><br/>

      <button onClick={criarUsuario}>Criar Usuário</button>

      <hr/>

      {/* ================= LIVRO ================= */}
      <h2>📘 Criar Livro</h2>

      <input placeholder="Título" value={titulo} onChange={e => setTitulo(e.target.value)} /><br/>
      <input placeholder="Autor" value={autor} onChange={e => setAutor(e.target.value)} /><br/>
      <input placeholder="Gênero" value={genero} onChange={e => setGenero(e.target.value)} /><br/>
      <input placeholder="Quantidade" value={quantidade} onChange={e => setQuantidade(e.target.value)} /><br/>

      <button onClick={criarLivro}>Criar Livro</button>

      <hr/>

      {/* ================= EMPRESTIMO ================= */}
      <h2>📖 Empréstimo</h2>

      <select onChange={e => setUsuarioSelecionado(e.target.value)}>
        <option>Usuário</option>
        {usuarios.map(u => (
          <option key={u.id} value={u.id}>{u.nome}</option>
        ))}
      </select>

      <br/><br/>

      <select onChange={e => setLivroSelecionado(e.target.value)}>
        <option>Livro</option>
        {livros.map(l => (
          <option key={l.id} value={l.id}>
            {l.titulo} ({l.quantidade - l.qtdEmprestados} disponíveis)
          </option>
        ))}
      </select>

      <br/><br/>

      <button onClick={emprestar}>Emprestar</button>

      <hr/>

      {/* ================= DEVOLUÇÃO ================= */}
      <h2>🔁 Devolução</h2>

      {emprestimos.filter(e => e.status === "ativo").map(emp => (
        <div key={emp.id}>
          <p>{nomeUsuario(emp.usuarioId)} - {emp.livrosIds.map(nomeLivro).join(", ")}</p>
          <button onClick={() => devolver(emp)}>Devolver</button>
        </div>
      ))}

    </div>
  );
}