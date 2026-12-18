// Mesma lógica usada no protótipo do front-end, agora centralizada no servidor.
// Assim, se os valores mudarem (nova pesquisa de preço, nova tarifa), só se atualiza aqui.

const IRRAD = { // kWh/m²/dia, médias aproximadas por estado (Atlas CRESESB/INPE)
  AC: 4.3, AL: 5.5, AP: 4.8, AM: 4.5, BA: 5.5, CE: 5.5, DF: 5.3, ES: 5.0, GO: 5.3,
  MA: 5.2, MT: 5.2, MS: 5.3, MG: 5.3, PA: 4.8, PB: 5.5, PR: 4.8, PE: 5.5, PI: 5.5,
  RJ: 4.9, RN: 5.6, RS: 4.6, RO: 4.7, RR: 4.9, SC: 4.5, SP: 5.0, SE: 5.4, TO: 5.3
};

const PAINEL_W = 550;
const PAINEL_AREA_M2 = 1.95;
const ESPACAMENTO = 1.3;
const EFICIENCIA = 0.78;

function custoPorKwp(potenciaKwp) {
  if (potenciaKwp < 5) return 2900;
  if (potenciaKwp < 20) return 2450;
  if (potenciaKwp < 75) return 1900;
  return 1700;
}

/**
 * @param {object} p
 * @param {string} p.estado   sigla UF, ex: "RJ"
 * @param {number} [p.custo]  custo mensal em R$ (modo "valor")
 * @param {number} [p.tarifa] tarifa em R$/kWh (modo "valor")
 * @param {number} [p.kwh]    consumo mensal em kWh (modo "kwh")
 * @param {number} [p.tarifaKwh] tarifa em R$/kWh (modo "kwh")
 */
function calcularSistema(p) {
  const irrad = IRRAD[p.estado];
  if (!irrad) {
    const err = new Error(`Estado inválido: ${p.estado}`);
    err.status = 400;
    throw err;
  }

  let consumoMensal, custoEquivalente;
  if (p.kwh) {
    consumoMensal = Number(p.kwh);
    custoEquivalente = consumoMensal * Number(p.tarifaKwh);
  } else {
    custoEquivalente = Number(p.custo);
    consumoMensal = custoEquivalente / Number(p.tarifa);
  }

  if (!consumoMensal || consumoMensal <= 0 || !custoEquivalente || custoEquivalente <= 0) {
    const err = new Error("Dados de consumo inválidos.");
    err.status = 400;
    throw err;
  }

  const consumoDiario = consumoMensal / 30;
  const potenciaKwp = consumoDiario / (irrad * EFICIENCIA);
  const numPlacas = Math.ceil((potenciaKwp * 1000) / PAINEL_W);
  const areaM2 = Math.round(numPlacas * PAINEL_AREA_M2 * ESPACAMENTO);

  const precoKwp = custoPorKwp(potenciaKwp);
  const investimentoMid = potenciaKwp * precoKwp;
  const investimentoLow = investimentoMid * 0.85;
  const investimentoHigh = investimentoMid * 1.15;
  const paybackMeses = Math.round(investimentoMid / custoEquivalente);

  return {
    consumoMensalKwh: Math.round(consumoMensal),
    potenciaKwp: Number(potenciaKwp.toFixed(1)),
    numPlacas,
    areaM2,
    investimento: {
      baixo: Math.round(investimentoLow),
      medio: Math.round(investimentoMid),
      alto: Math.round(investimentoHigh)
    },
    paybackMeses
  };
}

module.exports = { calcularSistema, IRRAD };
