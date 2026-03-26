import fs from 'fs';
import path from 'path';

// Caminho absoluto para o arquivo de dados
const filePath = path.join(process.cwd(), 'src', 'pages', 'api', 'bd.json');

export default function handler(req, res) {
    const jsonData = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(jsonData);

    const usuarios = parsed.usuarios || [];
    const livros = parsed.livros || [];
    const emprestimos = parsed.emprestimos || [];

    const { usuarioId, livrosIds, dataEmprestimo } = req.body;

    // Verificar se os campos obrigatórios foram enviados
    if (!usuarioId || !livrosIds || !dataEmprestimo) {
        return res.status(400).json({ mensagem: 'usuarioId, livrosIds e dataEmprestimo são obrigatórios.' });
    }

    // Verificar se o usuário existe
    const usuarioExiste = usuarios.some((usuario) => usuario.id === usuarioId);
    if (!usuarioExiste) {
        return res.status(400).json({ mensagem: 'Usuário não encontrado.' });
    }

    // Verificar se todos os livros existem e estão disponíveis
    for (const livroId of livrosIds) {
        const livro = livros.find((l) => l.id === livroId);

        if (!livro) {
            return res.status(400).json({ mensagem: `Livro com id "${livroId}" não encontrado.` });
        }

        if (livro.quantidade <= livro.qtdEmprestados) {
            return res.status(400).json({ mensagem: `Livro "${livro.titulo}" não está disponível para empréstimo.` });
        }
    }

    // Atualizar a quantidade de emprestados de cada livro
    for (const livroId of livrosIds) {
        const livro = livros.find((l) => l.id === livroId);
        livro.qtdEmprestados = livro.qtdEmprestados + 1;
    }

    // Criar o novo empréstimo com id manual simples
    const novoEmprestimo = {
        id: 'emp-' + Date.now(),
        usuarioId,
        livrosIds,
        dataEmprestimo,
        status: 'ativo'
    };

    emprestimos.push(novoEmprestimo);
    fs.writeFileSync(filePath, JSON.stringify({ ...parsed, livros, emprestimos }, null, 2));

    res.status(200).json({ mensagem: 'Empréstimo realizado com sucesso!', emprestimo: novoEmprestimo });
}
