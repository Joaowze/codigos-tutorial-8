require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env")
});

const express = require("express");
const app = express();

app.use(express.json());

app.get("/api/info", (req, res) => {
  res.json({
    status: "sucesso",
    mensagem: process.env.MENSAGEM_BOAS_VINDAS || "Mensagem padrao",
    ambiente: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/produtos", (req, res) => {
  res.json([
    { id: 1, nome: "Teclado Mecanico RGB", preco: 250.00 },
    { id: 2, nome: "Mouse Optico 10000 DPI", preco: 120.00 },
    { id: 3, nome: "Monitor IPS 24 Polegadas", preco: 850.00 }
  ]);
});

app.use((req, res) => {
  res.status(404).json({
    erro: "Endpoint nao encontrado na Vercel"
  });
});

module.exports = app;