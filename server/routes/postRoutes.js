const express = require('express');
const { getPosts, getPostById, createPost } = require('../controllers/postController');
const protect = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/').get(getPosts).post(protect, createPost);
router.route('/:id').get(getPostById);

module.exports = router;