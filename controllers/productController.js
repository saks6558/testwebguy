const Product = require('../models/Product');
const path = require('path');
const fs = require('fs');

// GET All Products
exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
};

// GET Single Product
exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
};

// POST New Product
exports.createProduct = async (req, res) => {
    try {
        const { name, category, description } = req.body;

        // Handle Files (Multer with processImage adds filename and path)
        let imagePath = 'no-photo.jpg';
        if (req.files && req.files['image']) {
            imagePath = 'uploads/' + req.files['image'][0].filename;
        }

        let datasheetPath = null;
        if (req.files && req.files['datasheet']) {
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
};

// PUT Update Product
exports.updateProduct = async (req, res) => {
    try {
        let product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found' });

        const { name, category, description } = req.body;

        if (name) product.name = name;
        if (category) product.category = category;
        if (description) product.description = description;

        if (req.files) {
            if (req.files['image']) {
                product.image = 'uploads/' + req.files['image'][0].filename;
            }
            if (req.files['datasheet']) {
                product.datasheet = req.files['datasheet'][0].filename;
            }
        }

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// DELETE Product
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found' });

        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Product removed' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// PRODUCT SEO DETAIL PAGE
exports.renderProductSEO = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.sendFile(path.join(__dirname, '../public', 'product-detail.html'));
        }

        const filePath = path.join(__dirname, '../public', 'product-detail.html');
        let html = fs.readFileSync(filePath, 'utf8');

        // Inject Dynamic Meta Tags
        const title = `${product.name} | Megger Thailand`;
        const description = product.description ? product.description.substring(0, 160) : 'รายละเอียดสินค้าเครื่องมือวัดและทดสอบไฟฟ้า Megger';
        const image = (product.image && product.image !== 'no-photo.jpg')
            ? (product.image.startsWith('http') ? product.image : `https://www.megger.co.th/${product.image}`)
            : 'https://www.megger.co.th/images/og-main.jpg';
        const url = `https://www.megger.co.th/product/${product._id}`;

        // JSON-LD Schema
        const schema = {
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "description": product.description,
            "image": image,
            "brand": { "@type": "Brand", "name": "Megger" },
            "offers": {
                "@type": "Offer",
                "url": url,
                "priceCurrency": "THB",
                "availability": "https://schema.org/InStock"
            }
        };

        html = html.replace(/<title id="meta-title">.*?<\/title>/, `<title>${title}</title>`);
        html = html.replace(/<meta name="title" id="meta-tag-title" content=".*?">/, `<meta name="title" content="${title}">`);
        html = html.replace(/<meta name="description" id="meta-description" content=".*?">/, `<meta name="description" content="${description}">`);
        html = html.replace(/<link rel="canonical" id="meta-canonical" href=".*?">/, `<link rel="canonical" href="${url}">`);
        html = html.replace(/<\/head>/, `<script type="application/ld+json">${JSON.stringify(schema)}</script>\n</head>`);

        // OG/Twitter Tags
        const ogTags = `
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${image}">
    <meta property="og:url" content="${url}">
    <meta property="twitter:title" content="${title}">
    <meta property="twitter:description" content="${description}">
    <meta property="twitter:image" content="${image}">
    <meta property="twitter:url" content="${url}">`;

        // Find first meta tag to replace or just append (Simplified for refactor)
        html = html.replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${title}">`);
        html = html.replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${description}">`);
        html = html.replace(/<meta property="og:image" content=".*?">/, `<meta property="og:image" content="${image}">`);
        html = html.replace(/<meta property="og:url" content=".*?">/, `<meta property="og:url" content="${url}">`);
        html = html.replace(/<meta property="twitter:title" content=".*?">/, `<meta property="twitter:title" content="${title}">`);
        html = html.replace(/<meta property="twitter:description" content=".*?">/, `<meta property="twitter:description" content="${description}">`);
        html = html.replace(/<meta property="twitter:image" content=".*?">/, `<meta property="twitter:image" content="${image}">`);
        html = html.replace(/<meta property="twitter:url" content=".*?">/, `<meta property="twitter:url" content="${url}">`);

        res.send(html);
    } catch (err) {
        console.error(err);
        res.sendFile(path.join(__dirname, '../public', 'product-detail.html'));
    }
};
