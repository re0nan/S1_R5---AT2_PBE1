const express = require ('express');
const app = express();
const fs = require("fs");
const PORT = 8081;

app.use(express.json());

// Rota POST /usuarios/novo
app.post("/usuarios/novo", (req, res) => {
  const { nome, email, senha } = req.body;

  try { 
    // Validações
  if (!nome || nome.length < 3) {
    return res.status(400).json({ erro: "Nome deve ter no mínimo 3 caracteres." });
  }

  if (!email || !email.includes("@")) {
    return res.status(400).json({ erro: "Email inválido. Deve conter '@'." });
  }

  if (!senha || senha.length < 4) {
    return res.status(400).json({ erro: "Senha deve ter no mínimo 4 caracteres." });
  }

   let usuarios = [];
        if (fs.existsSync("usuarios.json")) {
            usuarios = JSON.parse(fs.readFileSync("usuarios.json"));
            usuarios.push({ nome, email, senha });
            fs.writeFileSync("usuarios.json", JSON.stringify(usuarios), 'utf-8');
        }
        else {
            usuarios.push({ nome, email, senha });
            fs.writeFileSync("usuarios.json", JSON.stringify(usuarios), 'utf-8');
        }
        res.status(201).json({message: "Usuário cadastrado com sucesso"});

    } catch (error) {
        console.log(error);

        res.status(500).json({errorMessage: "ocorreu um erro ao processar"});
    }

});

// ativar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);

});