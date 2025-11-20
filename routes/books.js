const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

// Task 1: Get all books
router.get('/', booksController.getAllBooks);

// Task 2: Get book by ISBN
router.get('/isbn/:isbn', booksController.getBookByISBN);

// Task 3: Get books by author
router.get('/author/:author', booksController.getBooksByAuthor);

// Task 4: Get books by title
router.get('/title/:title', booksController.getBooksByTitle);

// Task 5: Get book review (by ISBN)
router.get('/review/:isbn', booksController.getBookReview);

router.post('/review/:isbn', booksController.addOrModifyReview);

// For registered user tasks, routes will be added with authentication

router.delete('/review/:isbn', booksController.deleteReview);


module.exports = router;
