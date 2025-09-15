const express = require('express');
const app = express();
const PORT = 8081;
app.use(express.json()); // permite ter o JSON no body

// Rota POST 
app.post('/soma', (req, res) => {
    const { numeros } = req.body;

    // verifica se veio um array
    if (!Array.isArray(numeros)) {
        return res.status(400).json({ erro: 'Envie os números em um array chamado "numeros".' });
    }

    // filtrar apenas os números
    const apenasNumeros = numeros.filter(n => typeof n === 'number');

    // Se não houver números válidos
    if (apenasNumeros.length === 0) {
        return res.status(400).json({ erro: 'Nenhum valor numérico válido foi enviado.' });
    }

    // soma com reduce
    const soma = apenasNumeros.reduce((acc, val) => acc + val, 0);

    res.json({
        numerosRecebidos: numeros,
        numerosValidos: apenasNumeros,
        resultado: soma
    });
});

// inicia o servidor

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
