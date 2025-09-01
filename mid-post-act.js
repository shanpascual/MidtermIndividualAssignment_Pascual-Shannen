// Name: Shannen G. Pascual     Section: WD-302
const express = require('express');
const app = express();

app.use(express.json()); // middleware to parse JSON request body

const movies = [
  { id: 1, title: 'Superman' },
  { id: 2, title: 'Thor' },
  { id: 3, title: 'Iron Man' }
];

// add a movie
app.post('/api/movies', (req, res) => {
  const movie = {
    id: movies.length + 1,
    title: req.body.title
  };
  movies.push(movie);
  res.send(movie);
});

app.listen(4000, () => {
  console.log('Server running on http://localhost:4000');
});
