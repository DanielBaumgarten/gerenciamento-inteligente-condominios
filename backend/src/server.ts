import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Gestão Inteligente de Condomínios");
});

app.listen(3000, () => {
  console.log("Servidor executando na porta 3000");
});