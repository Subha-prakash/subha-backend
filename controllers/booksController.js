const fs = require('fs').promises;

// Task 1: Get all books
async function getAllBooks(req, res) {
  try {
    let books = await fs.readFile('./data/books.json', 'utf8');
    books = JSON.parse(books);
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: 'Error reading books data' });
  }
}

// Task 2: Get book by ISBN
async function getBookByISBN(req, res) {
  try {
    const isbn = req.params.isbn;
    let books = await fs.readFile('./data/books.json', 'utf8');
    books = JSON.parse(books);
    const book = books.find(b => b.isbn === isbn);
    if (book) res.json(book);
    else res.status(404).json({ message: 'Book not found' });
  } catch (err) {
    res.status(500).json({ message: 'Error reading books data' });
  }
}

// Task 3: Get books by author
async function getBooksByAuthor(req, res) {
  try {
    const author = req.params.author;
    let books = await fs.readFile('./data/books.json', 'utf8');
    books = JSON.parse(books);
    const filtered = books.filter(b => b.author === author);
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: 'Error reading books data' });
  }
}

// Task 4: Get books by title
async function getBooksByTitle(req, res) {
  try {
    const title = req.params.title;
    let books = await fs.readFile('./data/books.json', 'utf8');
    books = JSON.parse(books);
    const filtered = books.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: 'Error reading books data' });
  }
}

// Task 5: Get book review
async function getBookReview(req, res) {
  try {
    const isbn = req.params.isbn;
    let reviews = await fs.readFile('./reviews/reviews.json', 'utf8');
    reviews = JSON.parse(reviews);
    const bookReviews = reviews.filter(r => r.isbn === isbn);
    res.json(bookReviews);
  } catch (err) {
    res.status(500).json({ message: 'Error reading reviews' });
  }
}

async function addOrModifyReview(req, res) {
  const isbn = req.params.isbn;
  const { username, review } = req.body;
  if (!username || !review) {
    return res.status(400).json({ message: 'Username and review required' });
  }
  let data = await fs.readFile('./reviews/reviews.json', 'utf-8');
  let reviews = JSON.parse(data);

  // Check if this user already reviewed this isbn
  const idx = reviews.findIndex(r => r.isbn === isbn && r.username === username);
  if (idx >= 0) {
    reviews[idx].review = review;
  } else {
    reviews.push({ isbn, username, review });
  }

  await fs.writeFile('./reviews/reviews.json', JSON.stringify(reviews, null, 2));
  res.json({ message: 'Review added/modified successfully' });
}


async function deleteReview(req, res) {
  const isbn = req.params.isbn;
  const { username } = req.body;
  if (!username) {
    return res.status(400).json({ message: 'Username required' });
  }
  let data = await fs.readFile('./reviews/reviews.json', 'utf-8');
  let reviews = JSON.parse(data);

  // Find the index of the review to delete
  const index = reviews.findIndex(r => r.isbn === isbn && r.username === username);
  if (index === -1) {
    return res.status(404).json({ message: 'Review not found for this user and book' });
  }
  reviews.splice(index, 1);
  await fs.writeFile('./reviews/reviews.json', JSON.stringify(reviews, null, 2));
  res.json({ message: 'Review deleted successfully' });
}





module.exports = {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle,
  getBookReview,
   addOrModifyReview,
    deleteReview
};

