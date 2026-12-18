const express = require("express");
const { calcularSistema } = require("../lib/solarCalc");

const router = express.Router();

// POST /api/calcular
// body (modo valor): { estado: "RJ", custo: 1300, tarifa: 0.92 }
// body (modo kwh):   { estado: "RJ", kwh: 500, tarifaKwh: 0.92 }
router.post("/", (req, res) => {
  try {
    const resultado = calcularSistema(req.body);
    res.json(resultado);
  } catch (err) {
    res.status(err.status || 500).json({ erro: err.message });
  }
});

module.exports = router;
