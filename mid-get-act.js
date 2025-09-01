// Name: Shannen G. Pascual     Section: WD-302
const express = require('express');
const app = express();
const port = 4000;

const movies = [
  { id: 1, title: 'Superman' },
  { id: 2, title: 'Thor' },
  { id: 3, title: 'Iron Man' }
];

// get all movies
app.get('/api/movies', (req, res) => {
  res.send(movies);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

// get movie by id
app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find(m => m.id === parseInt(req.params.id));
  if (!movie) return res.status(404).send('The movie with the given ID was not found.');
  res.send(movie);
});
