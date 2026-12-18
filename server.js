const express = require("express");
const cors = require("cors");

const cepRoutes = require("./routes/cep");
const calcularRoutes = require("./routes/calcular");

const app = express();
app.use(cors()); // em produção, troque por: cors({ origin: "https://seu-site.com" })
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("API da Calculadora Solar está no ar.");
});

app.use("/api/cep", cepRoutes);
app.use("/api/calcular", calcularRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
