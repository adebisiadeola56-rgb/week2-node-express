const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Adeola Week 2 API');
});

app.post('/user', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Missing data' });
  }

  res.json({ message: `Hello, ${name}!` });
});

app.get('/user/:id', (req, res) => {
  res.json({ message: `User ${req.params.id} profile` });
});

app.listen(3000, () => {
  console.log('Server is running!');
});
