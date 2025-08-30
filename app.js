const express = require('express'); // Importa o express no projeto
const app = express(); // Instância do express

const PORT = 8081;

app.listen(PORT,()=>{
console.log(`servidor rodando em http://localhost:${PORT}`);
});