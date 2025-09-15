const express = require("express")
const app = express();
const PORT = 8081;

app.use(express.json());

// rota POST /alunos/notas
app.post("/alunos/notas", (req, res) => {
  const { nome, notas } = req.body;

  // validações
  if (!nome || !Array.isArray(notas) || notas.length === 0) {
    return res.status(400).json({ erro: "Envie um nome e uma lista de notas válidas." });
  }

  // calcular média
  const soma = notas.reduce((acc, nota) => acc + nota, 0);
  const media = soma / notas.length;

  // determinar a situação
  const situacao = media > 6 ? "APROVADO" : "REPROVADO";

  // resposta
  res.json({
    nome,
    media: media.toFixed(2), // 2 casas decimais
    situacao
  });
});

// iniciar o servidor

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});
