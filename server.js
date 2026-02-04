const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const helmet = require('helmet');
const multer = require('multer');

// Load env vars
require('dotenv').config();

const isProd = process.env.NODE_ENV === 'production';

// Connect to Database
const connectDB = require('./config/db');
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

// If deployed behind a reverse proxy (Render / Nginx / etc.)
if (isProd) {
    app.set('trust proxy', 1);
}

// Middleware
app.use(helmet({
    // CSP often blocks inline scripts/styles on simple static sites.
    // Re-enable and tighten once you define a CSP for your assets.
    contentSecurityPolicy: false,
}));
app.disable('x-powered-by');
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Health check (useful for Render)
app.get('/health', (req, res) => {
    res.status(200).json({ ok: true, uptime: process.uptime() });
});

// Session Configuration
app.use(session({
    name: 'sid',
    secret: process.env.SESSION_SECRET || 'megger-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: isProd, // HTTPS only in production
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Static Files
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// -------------------------------------------------------------------
// ROUTES
// -------------------------------------------------------------------

// Import Routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const blogRoutes = require('./routes/blogRoutes');
const portfolioRoutes = require('./routes/portfolioRoutes');
const seoRoutes = require('./routes/seoRoutes');
const contactRoutes = require('./routes/contactRoutes');

// API Routes
app.use('/api', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/portfolios', portfolioRoutes);
app.use('/api/contact', contactRoutes);

// SEO & General Routes
app.use('/', seoRoutes);

// Static error pages (optional)
app.use((req, res, next) => {
    // If route not found, serve a friendly 404 page if it exists
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'), (err) => {
        if (err) return res.status(404).json({ error: 'Not Found' });
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Global Error:', err);
    if (err instanceof multer.MulterError) {
        return res.status(400).json({ error: err.message });
    }
    if (err) {
        // Try serve a 500 page
        return res.status(500).sendFile(path.join(__dirname, 'public', '500.html'), (sendErr) => {
            if (sendErr) return res.status(500).json({ error: err.message || 'Server Error' });
        });
    }
    next();
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
