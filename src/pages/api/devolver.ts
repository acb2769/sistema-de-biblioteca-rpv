import fs from 'fs';
import path from 'path';

// Caminho absoluto para o arquivo de dados
const filePath = path.join(process.cwd(), 'src', 'pages', 'api', 'bd.json');

export default function handler(req, res) {
    const jsonData = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(jsonData);

    const livros = parsed.livros || [];
    const emprestimos = parsed.emprestimos || [];

    const { emprestimoId, livrosIds } = req.body;

    // Verificar se os campos obrigatórios foram enviados
    if (!emprestimoId || !livrosIds) {
        return res.status(400).json({ mensagem: 'emprestimoId e livrosIds são obrigatórios.' });
    }

    // Localizar o empréstimo ativo
    const emprestimo = emprestimos.find((e) => e.id === emprestimoId);

    if (!emprestimo) {
        return res.status(400).json({ mensagem: 'Empréstimo não encontrado.' });
    }

    if (emprestimo.status !== 'ativo') {
        return res.status(400).json({ mensagem: 'Este empréstimo já foi concluído.' });
    }

    // Verificar se os livros devolvidos pertencem a este empréstimo
    for (const livroId of livrosIds) {
        if (!emprestimo.livrosIds.includes(livroId)) {
            return res.status(400).json({ mensagem: `Livro com id "${livroId}" não pertence a este empréstimo.` });
        }
    }

    // Decrementar qtdEmprestados de cada livro devolvido
    for (const livroId of livrosIds) {
        const livro = livros.find((l) => l.id === livroId);
        if (livro) {
            livro.qtdEmprestados = livro.qtdEmprestados - 1;
        }
    }

    // Verificar se todos os livros do empréstimo foram devolvidos
    const todosDevolvidos = emprestimo.livrosIds.every((id) => livrosIds.includes(id));

    if (todosDevolvidos) {
        emprestimo.status = 'concluído';
        emprestimo.dataDevolucao = new Date().toISOString().split('T')[0];
    }

    fs.writeFileSync(filePath, JSON.stringify({ ...parsed, livros, emprestimos }, null, 2));

    res.status(200).json({ mensagem: 'Devolução realizada com sucesso!', emprestimo });
}
