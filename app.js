// Importa os módulos necessários
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

// Define EJS como mecanismo de visualização
app.set('view engine', 'ejs');
// app.use(express.static(path.join(__dirname, 'src')));
app.use(express.static(__dirname + '/src'));

// Lê o arquivo de dados JSON
const jsonData = fs.readFileSync('./data/articles.json', 'utf8');
const data = JSON.parse(jsonData);
const { articles, edition, publicationName, lastVerifiedAt } = data; // A estrutura JSON possui os dados exibidos na página principal

// Define rotas e middlewares
// Rota de exemplo
app.get('/', (req, res) => {
    const desiredArticleId = 1; // Substitua 1 pelo ID do artigo desejado
    res.render('index', { articles: articles, desiredArticleId: desiredArticleId, edition: edition, publicationName: publicationName, lastVerifiedAt: lastVerifiedAt });
});

// Inicia o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor em execução na porta ${PORT}`);
});
