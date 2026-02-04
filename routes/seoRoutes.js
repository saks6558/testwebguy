const express = require('express');
const router = express.Router();
const { renderProductSEO } = require('../controllers/productController');
const { renderBlogSEO } = require('../controllers/blogController');
const { getSitemap } = require('../controllers/seoController');
const { requireAuth } = require('../middleware/auth');
const path = require('path');

// Dynamic SEO Detail Pages
router.get('/product/:id', renderProductSEO);
router.get('/blog/:id', renderBlogSEO);

// Dynamic Sitemap
router.get('/sitemap.xml', getSitemap);

// Admin Route (Protected)
router.get(['/admin', '/admin.html'], requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, '../views', 'admin.html'));
});

// Root Redirect
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public', 'index.html'));
});

module.exports = router;
