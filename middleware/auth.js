const rateLimit = require('express-rate-limit');

// Protect routes that require authentication
exports.requireAuth = (req, res, next) => {
    if (req.session && req.session.isAuthenticated) {
        return next();
    }
    res.status(401).json({ error: 'Unauthorized' });
};

// Rate limiter for login attempts
exports.loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 login requests per window
    message: { error: 'Too many login attempts, please try again after 15 minutes' }
});
