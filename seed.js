const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const Product = require('./models/Product');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to DB
connectDB();

// Read JSON file
const products = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'data', 'products.json'), 'utf-8')
);

// Import Data
const importData = async () => {
    try {
        // Clear existing data
        await Product.deleteMany();
        console.log('Data Destroyed...');

        // Map categories to match Enum
        const formattedProducts = products.map(p => {
            let category = p.category;
            // Simple mapping to match Schema Enums
            if (category === 'Resistance Ohmmeter') category = 'Low Resistance';

            return {
                name: p.name,
                category: category,
                description: p.description,
                image: p.image,
                datasheet: null // Default for now
            };
        });

        await Product.create(formattedProducts);
        console.log('Data Imported Successfully!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

// Delete Data
const deleteData = async () => {
    try {
        await Product.deleteMany();
        console.log('Data Destroyed!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    deleteData();
} else {
    importData();
}
