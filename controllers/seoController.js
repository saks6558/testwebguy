const Product = require('../models/Product');
const Blog = require('../models/Blog');

// Dynamic Sitemap Generation
exports.getSitemap = async (req, res) => {
    try {
        const products = await Product.find({}, '_id updatedAt');
        const blogs = await Blog.find({}, '_id updatedAt');

        let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.megger.co.th/</loc><priority>1.0</priority></url>
  <url><loc>https://www.megger.co.th/products.html</loc><priority>0.8</priority></url>
  <url><loc>https://www.megger.co.th/services.html</loc><priority>0.8</priority></url>
  <url><loc>https://www.megger.co.th/about.html</loc><priority>0.7</priority></url>
  <url><loc>https://www.megger.co.th/contact.html</loc><priority>0.7</priority></url>`;

        products.forEach(p => {
            xml += `
  <url>
    <loc>https://www.megger.co.th/product/${p._id}</loc>
    <lastmod>${p.updatedAt ? p.updatedAt.toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}</lastmod>
    <priority>0.6</priority>
  </url>`;
        });

        blogs.forEach(b => {
            xml += `
  <url>
    <loc>https://www.megger.co.th/blog/${b._id}</loc>
    <lastmod>${b.updatedAt ? b.updatedAt.toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}</lastmod>
    <priority>0.5</priority>
  </url>`;
        });

        xml += `\n</urlset>`;
        res.header('Content-Type', 'application/xml');
        res.status(200).send(xml);
    } catch (err) {
        console.error(err);
        res.status(500).end();
    }
};
