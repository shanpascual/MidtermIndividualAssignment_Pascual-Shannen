// Name: Shannen G. Pascual     Section: WD-302
const express = require('express');
const app = express();

const port = 3000;

app.get('/', (req, res) => {
  res.send("Shannen's New App!");
});

// Simulated API route
app.get('/api/heroes', (req, res) => {
  res.send(['Superman', 'Iron Man', 'Batman', 'Hulk']);
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});

// Single Params
app.get('/api/heroes/:id', (req, res) => {
  res.send(req.params.id);
});

// Multi Params
app.get('/api/heroes/:title/:publisher', (req, res) => {
  res.send(`${req.params.title} from ${req.params.publisher}`);
});

// Query Params
app.get('/api/heroes/:title/:publisher', (req, res) => {
  res.send([req.params, req.query]);
});

