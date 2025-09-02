const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res) => { //chave para de acesso para o arquivo json
    try {
        const data = fs.readFileSync(`./usuarios.json`, `utf-8`); // ler o arquivo json
        let usuarios = JSON.parse(data); // transformar em objeto java script
        res.status(200).json(usuarios);
    } catch (error) {
        console.error("erro ao ler o arquivp json", error);
        res.status(500).send("erro interno no servidor")
    }
})

app.listen(PORT, () => {
    console.log(`Servidor está rodando em HTTP://localhost:${PORT}`);
})