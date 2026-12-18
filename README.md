# Calculadora Solar — Backend

API simples com duas rotas:

- `GET /api/cep/:cep` → consulta o CEP na API pública ViaCEP e devolve UF e cidade.
- `POST /api/calcular` → calcula consumo, potência, placas, área de telhado, investimento e payback.

## Rodando localmente (se um dia usar um computador)

```bash
npm install
npm start
```

## Subindo pro GitHub (pelo celular ou computador)

1. Crie um repositório novo no GitHub (ex: `calculadora-solar-backend`).
2. Suba todos os arquivos desta pasta para esse repositório (pelo site do GitHub dá pra arrastar os arquivos direto, sem usar terminal).
3. **Não suba a pasta `node_modules`** — ela nem deve existir ainda, o `.gitignore` já cuida disso.

## Hospedando (Render, Railway, etc.)

1. Crie uma conta no serviço escolhido e conecte sua conta do GitHub.
2. Escolha "New Web Service" (ou equivalente) e selecione este repositório.
3. Configure:
   - **Build command:** `npm install`
   - **Start command:** `npm start`
4. O serviço vai te dar uma URL pública, por exemplo `https://calculadora-solar-backend.onrender.com`.

## Conectando ao site (front-end)

No `calculadora-solar.html`, troque o cálculo que roda só no navegador por uma chamada para essa URL, por exemplo:

```js
fetch("https://SEU-BACKEND.onrender.com/api/calcular", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ estado: "RJ", custo: 1300, tarifa: 0.92 })
})
  .then(r => r.json())
  .then(resultado => console.log(resultado));
```

## O que NÃO está incluído (de propósito)

- **Tarifa ao vivo da ANEEL**: a ANEEL não oferece uma API pública simples pra isso. Dá pra automatizar depois com um scraper, mas é um projeto à parte — por enquanto a tarifa continua sendo informada pelo usuário ou vinda de um valor de referência.
- **Autenticação/limite de uso**: esta API é aberta. Se for usar em produção de verdade, vale adicionar um limite de requisições (rate limiting) pra evitar abuso.
