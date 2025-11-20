const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Routers
const booksRouter = require('./routes/books');
const usersRouter = require('./routes/users');




app.use('/books', booksRouter);

app.use('/users', usersRouter);

app.get('/', (req, res) => {
  res.send('Welcome to the Bookshop API!');
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
