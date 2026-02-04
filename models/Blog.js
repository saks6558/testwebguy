const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true
    },
    slug: {
        type: String,
        unique: true
    },
    author: {
        type: String,
        default: 'Megger Admin'
    },
    content: {
        type: String,
        required: [true, 'Please add content']
    },
    image: {
        type: String,
        default: 'no-photo.jpg'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Create slug from title before saving
BlogSchema.pre('save', function (next) {
    if (!this.slug) {
        this.slug = this.title
            .toLowerCase()
            .replace(/[^\w\u0E00-\u0E7F]+/g, '-') // Support Thai characters
            .replace(/^-+|-+$/g, '');
    }
    next();
});

module.exports = mongoose.model('Blog', BlogSchema);
