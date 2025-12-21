const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a product name'],
        trim: true
    },
    category: {
        type: String,
        required: true,
        enum: [
            'Insulation Testing',
            'Cable Fault',
            'Circuit Breaker',
            'Relay Protection',
            'Transformer Testing',
            'Low Resistance',
            'General Electrical'
        ]
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    image: {
        type: String,
        default: 'no-photo.jpg'
    },
    datasheet: {
        type: String, // Path to PDF file
        default: null
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Product', ProductSchema);
