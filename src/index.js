require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const departamentoRoutes = require('./routes/departamento.routes');
const cargoRoutes = require('./routes/cargo.routes');
const funcionarioRoutes = require('./routes/funcionario.routes');
const projetoRoutes = require('./routes/projeto.routes');
const tarefaRoutes = require('./routes/tarefa.routes');

const app = express();
app.use(express.json());

// Rotas
app.use('/departamentos', departamentoRoutes);
app.use('/cargos', cargoRoutes);
app.use('/funcionarios', funcionarioRoutes);
app.use('/projetos', projetoRoutes);
app.use('/tarefas', tarefaRoutes);

// conexão com MongoDB Atlas
const {
  DB_USER,
  DB_PASS,
  DB_HOST,
  DB_NAME,
  PORT = 3000
} = process.env;

if (!DB_USER || !DB_PASS || !DB_HOST || !DB_NAME) {
  console.error('Por favor, configure as variáveis DB_USER, DB_PASS, DB_HOST e DB_NAME no arquivo .env');
  process.exit(1);
}

const uri = `mongodb+srv://${DB_USER}:${DB_PASS}@${DB_HOST}/${DB_NAME}?retryWrites=true&w=majority`;

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('MongoDB conectado');
  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}).catch(err => {
  console.error('Erro ao conectar no MongoDB:', err.message);
});
