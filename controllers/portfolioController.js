const Portfolio = require('../models/Portfolio');

// GET All Portfolio Items
exports.getAllPortfolios = async (req, res) => {
    try {
        const portfolios = await Portfolio.find().sort({ createdAt: -1 });
        res.json(portfolios);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
};

// GET Single Portfolio Item
exports.getPortfolioById = async (req, res) => {
    try {
        const portfolio = await Portfolio.findById(req.params.id);
        if (!portfolio) return res.status(404).json({ error: 'Portfolio not found' });
        res.json(portfolio);
    } catch (err) {
        res.status(500).json({ error: 'Server Error' });
    }
};

// POST New Portfolio Item
exports.createPortfolio = async (req, res) => {
    try {
        const { title, client, category, description, statusClass, completionYear } = req.body;
        let imagePath = 'no-photo.jpg';
        if (req.file) {
            imagePath = 'uploads/' + req.file.filename;
        }

        const newPortfolio = await Portfolio.create({
            title, client, category, description,
            image: imagePath,
            statusClass: statusClass || 'status-success',
            completionYear: completionYear ? parseInt(completionYear) : undefined
        });
        res.status(201).json(newPortfolio);
    } catch (err) {
        console.error(err);
        res.status(400).json({ error: 'Failed to create portfolio item' });
    }
};

// PUT Update Portfolio Item
exports.updatePortfolio = async (req, res) => {
    try {
        let portfolio = await Portfolio.findById(req.params.id);
        if (!portfolio) return res.status(404).json({ error: 'Portfolio not found' });

        const { title, client, category, description, statusClass, completionYear } = req.body;
        if (title) portfolio.title = title;
        if (client) portfolio.client = client;
        if (category) portfolio.category = category;
        if (description) portfolio.description = description;
        if (statusClass) portfolio.statusClass = statusClass;
        if (completionYear) portfolio.completionYear = parseInt(completionYear);

        if (req.file) {
            portfolio.image = 'uploads/' + req.file.filename;
        }

        const updatedPortfolio = await portfolio.save();
        res.json(updatedPortfolio);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};

// DELETE Portfolio Item
exports.deletePortfolio = async (req, res) => {
    try {
        const portfolio = await Portfolio.findById(req.params.id);
        if (!portfolio) return res.status(404).json({ error: 'Portfolio not found' });
        await Portfolio.findByIdAndDelete(req.params.id);
        res.json({ message: 'Portfolio removed' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
};
