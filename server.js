
// Importar o módulo do Express
const express = require('express');


const userRoutes = require('./src/routes/userRoutes')

//Criar uma aplicação express
const app = express();

//Para definir para que o express
app.use(express.json())

//Definir a porta em que o servidor irá funcionar (escutar)
const porta = 8000;

//Rota de Teste da API
app.get('/api', (req, res) => {
    res.send("API de Usuários está funcionando")
});

app.use('/api/users', userRoutes)



//Iniciar o servidor
app.listen(porta, () =>{
    console.log(`Servidor rodando em http://localhost:${porta}`)
})