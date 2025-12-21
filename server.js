const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Load env vars
require('dotenv').config();

// Connect to Database
const connectDB = require('./config/db');
connectDB();

const Product = require('./models/Product');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '500mb' }));
app.use(bodyParser.urlencoded({ limit: '500mb', extended: true }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Storage Engine
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: function (req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 500 * 1024 * 1024 }, // 500MB explicitly calculated
});

// -------------------------------------------------------------------
// API ROUTES (MongoDB Version)
// -------------------------------------------------------------------

// GET All Products
app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
});

// GET Single Product
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
});

// POST New Product
app.post('/api/products', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'datasheet', maxCount: 1 }]), async (req, res) => {
    try {
        const { name, category, description } = req.body;

        // Handle Files
        let imagePath = 'no-photo.jpg';
        if (req.files['image']) {
            imagePath = 'uploads/' + req.files['image'][0].filename;
        }

        let datasheetPath = null;
        if (req.files['datasheet']) {
            datasheetPath = req.files['datasheet'][0].filename;
        }

        const newProduct = await Product.create({
            name,
            category,
            description,
            image: imagePath,
            datasheet: datasheetPath
        });

        res.status(201).json(newProduct);
    } catch (err) {
        console.error(err);
        res.status(400).json({ error: 'Failed to create product' });
    }
});

// DELETE Product
app.delete('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product removed' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// PUT Update Product
app.put('/api/products/:id', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'datasheet', maxCount: 1 }]), async (req, res) => {
    try {
        let product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        const { name, category, description } = req.body;

        // Update Text Fields
        if (name) product.name = name;
        if (category) product.category = category;
        if (description) product.description = description;

        // Update Files if uploaded
        if (req.files['image']) {
            // Optional: Delete old image if not default
            product.image = 'uploads/' + req.files['image'][0].filename;
        }

        if (req.files['datasheet']) {
            product.datasheet = req.files['datasheet'][0].filename;
        }

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// Ensure Uploads Directory Exists
if (!fs.existsSync('./uploads')) {
    fs.mkdirSync('./uploads');
    console.log('Created uploads directory');
}

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Global Error:', err);
    if (err instanceof multer.MulterError) {
        return res.status(400).json({ error: err.message });
    }
    if (err) {
        return res.status(500).json({ error: err.message || 'Server Error' });
    }
    next();
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
