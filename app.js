const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/livros", (req, res) => { //chave para de acesso para o arquivo json
    try {
        const { nomeLivro, lancamento, autor } = req.query;
        const data = fs.readFileSync(`./livros.json`, `utf-8`); // ler o arquivo json
        let livros = JSON.parse(data); // transformar em objeto java script
        if (nomeLivro) {
            livros = livros.filter(livro => livro.nomeLivro.toLowerCase().includes(nomeLivro.toLowerCase()));
        }
        if (lancamento) {
            livros = livros.filter(livro => livro.lancamento <= lancamento);
        }
        if (autor) {
            livros = livros.filter(livro => livro.autor.toLowerCase().includes(autor.toLowerCase()));
        }
        res.status(200).json(livros);
    } catch (error) {
        console.error("erro ao ler o arquivp json", error);
        res.status(500).send("erro interno no servidor")
    }
})

app.listen(PORT, () => {
    console.log(`Servidor está rodando em HTTP://localhost:${PORT}`);
})