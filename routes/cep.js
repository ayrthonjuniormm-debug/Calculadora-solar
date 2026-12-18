const express = require("express");
const fetch = require("node-fetch");

const router = express.Router();

// GET /api/cep/01001000  →  { uf: "SP", cidade: "São Paulo", bairro: "Sé" }
router.get("/:cep", async (req, res) => {
  const cep = req.params.cep.replace(/\D/g, "");

  if (cep.length !== 8) {
    return res.status(400).json({ erro: "CEP deve ter 8 dígitos." });
  }

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await resposta.json();

    if (dados.erro) {
      return res.status(404).json({ erro: "CEP não encontrado." });
    }

    res.json({
      uf: dados.uf,
      cidade: dados.localidade,
      bairro: dados.bairro
    });
  } catch (err) {
    // A API do ViaCEP pode falhar ou ficar fora do ar — isso é tratado aqui,
    // não escondido: o front-end recebe um erro claro em vez de travar.
    res.status(502).json({ erro: "Não foi possível consultar o CEP agora. Tente de novo em instantes." });
  }
});

module.exports = router;
