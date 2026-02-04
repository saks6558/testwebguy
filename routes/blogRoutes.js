const express = require('express');
const router = express.Router();
const {
    getAllBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog
} = require('../controllers/blogController');
const { requireAuth } = require('../middleware/auth');
const { upload, processImage } = require('../middleware/upload');

// Public Routes
router.get('/', getAllBlogs);
router.get('/:id', getBlogById);

// Protected Routes
router.post('/', requireAuth, upload.single('image'), processImage, createBlog);
router.put('/:id', requireAuth, upload.single('image'), processImage, updateBlog);
router.delete('/:id', requireAuth, deleteBlog);

module.exports = router;
