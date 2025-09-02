const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/eventos", (req, res) => { //chave para de acesso para o arquivo json
    try {
        const { dataEvento } = req.query;
        const data = fs.readFileSync(`./eventos.json`, `utf-8`); // ler o arquivo json
        let eventos = JSON.parse(data); // transformar em objeto java script
        if (dataEvento) {
            eventos = eventos.filter(evento => evento.data.includes(dataEvento));
        }
        res.status(200).json(eventos);
    } catch (error) {
        console.error("erro ao ler o arquivp json", error);
        res.status(500).send("erro interno no servidor")
    }
})

app.listen(PORT, () => {
    console.log(`Servidor está rodando em HTTP://localhost:${PORT}`);
})