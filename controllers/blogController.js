const Blog = require('../models/Blog');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

// GET All Blogs
exports.getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.json(blogs);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
};

// GET Single Blog
exports.getBlogById = async (req, res) => {
    try {
        const { id } = req.params;
        let blog;
        if (mongoose.Types.ObjectId.isValid(id)) {
            blog = await Blog.findById(id);
        } else {
            blog = await Blog.findOne({ slug: id });
        }
        if (!blog) return res.status(404).json({ error: 'Blog not found' });
        res.json(blog);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
};

// POST New Blog
exports.createBlog = async (req, res) => {
    try {
        const { title, content, author } = req.body;
        let imagePath = 'no-photo.jpg';
        if (req.file) {
            imagePath = 'uploads/' + req.file.filename;
        }

        const newBlog = await Blog.create({
            title,
            content,
            author,
            image: imagePath
        });
        res.status(201).json(newBlog);
    } catch (err) {
        console.error(err);
        res.status(400).json({ error: 'Failed to create blog' });
    }
};

// PUT Update Blog
exports.updateBlog = async (req, res) => {
    try {
        let blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ error: 'Blog not found' });

        const { title, content, author } = req.body;
        if (title) blog.title = title;
        if (content) blog.content = content;
        if (author) blog.author = author;

        if (req.file) {
            blog.image = 'uploads/' + req.file.filename;
        }

        const updatedBlog = await blog.save();
        res.json(updatedBlog);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// DELETE Blog
exports.deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ error: 'Blog not found' });
        await Blog.findByIdAndDelete(req.params.id);
        res.json({ message: 'Blog removed' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// BLOG SEO DETAIL PAGE
exports.renderBlogSEO = async (req, res) => {
    try {
        const { id } = req.params;
        let blog;
        if (mongoose.Types.ObjectId.isValid(id)) {
            blog = await Blog.findById(id);
        } else {
            blog = await Blog.findOne({ slug: id });
        }

        if (!blog) {
            return res.sendFile(path.join(__dirname, '../public', 'blog-detail.html'));
        }

        const filePath = path.join(__dirname, '../public', 'blog-detail.html');
        let html = fs.readFileSync(filePath, 'utf8');

        const title = `${blog.title} | Megger Thailand`;
        const description = blog.content ? blog.content.replace(/<[^>]*>?/gm, '').substring(0, 160) : 'อ่านข่าวสารล่าสุดจาก Megger Thailand';
        const image = (blog.image && blog.image !== 'no-photo.jpg')
            ? (blog.image.startsWith('http') ? blog.image : `https://www.megger.co.th/${blog.image}`)
            : 'https://www.megger.co.th/images/og-main.jpg';
        const url = `https://www.megger.co.th/blog/${blog._id}`;

        // JSON-LD Schema
        const schema = {
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            "headline": blog.title,
            "description": description,
            "image": image,
            "datePublished": blog.createdAt,
            "author": { "@type": "Person", "name": blog.author || "Megger Thailand" }
        };

        html = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`);
        html = html.replace(/<!-- meta-tags-placeholder -->/, `
    <meta name="title" content="${title}">
    <meta name="description" content="${description}">
    <link rel="canonical" href="${url}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${image}">
    <meta property="og:url" content="${url}">
    <meta property="twitter:title" content="${title}">
    <meta property="twitter:description" content="${description}">
    <meta property="twitter:image" content="${image}">
    <meta property="twitter:url" content="${url}">
    <script type="application/ld+json">${JSON.stringify(schema)}</script>`);

        res.send(html);
    } catch (err) {
        console.error(err);
        res.sendFile(path.join(__dirname, '../public', 'blog-detail.html'));
    }
};
