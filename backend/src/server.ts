import app from './app.js';

const PORT = 3000;

app.get('/', (req, res) => {
  res.send('API rodando')
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});