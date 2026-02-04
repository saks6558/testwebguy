const mongoose = require('mongoose');

const PortfolioSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a project title'],
        trim: true
    },
    client: {
        type: String,
        required: [true, 'Please add a client name'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Please add a category'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    image: {
        type: String,
        default: 'no-photo.jpg'
    },
    statusClass: {
        type: String,
        enum: ['status-success', 'status-warning', 'status-info'],
        default: 'status-success'
    },
    completionYear: {
        type: Number,
        min: 2000,
        max: new Date().getFullYear() + 1
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Portfolio', PortfolioSchema);
