const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 4000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send('hi');
});

app.get('/json', (req, res) => {
  res.json({ text: 'hi', numbers: [1, 2, 3] });
});

app.get('/echo', (req, res) => {
  const input = req.query.input || '';
  res.json({
    normal: input,
    upper: input.toUpperCase(),
    lower: input.toLowerCase(),
    length: input.length
  });
});

app.post('/echo', (req, res) => {
  const input = req.body.input || '';
  res.json({
    normal: input,
    upper: input.toUpperCase(),
    lower: input.toLowerCase(),
    length: input.length
  });
});

app.get('/form', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'chat.html'));
});

app.listen(port, () => {
  console.log(`Express server running on port ${port}`);
});
