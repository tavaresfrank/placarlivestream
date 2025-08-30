const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let dados = {
  time1: "Time A",
  time2: "Time B",
  placar1: 0,
  placar2: 0,
  tempo: "00:00"
};

// Rota para pegar os dados
app.get("/api/dados", (req, res) => {
  res.json(dados);
});

// Rota para atualizar os dados
app.post("/api/dados", (req, res) => {
  dados = { ...dados, ...req.body };
  res.json(dados);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
