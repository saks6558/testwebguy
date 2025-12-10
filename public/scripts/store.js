/**
 * MEGGER THAILAND - DATA STORE (Serverless Fallback)
 * uses localStorage to simulate a database.
 */

const DEFAULT_PRODUCTS = [
    {
        id: 1709991234567,
        name: "MIT515 5kV Insulation Tester",
        category: "Insulation Testing",
        description: "5 kV Insulation Resistance Tester with CAT IV 600V safety rating. \n\nThe MIT515 offering CAT IV, the MIT515 is the simplest of the new range of small light 5 kV insulation resistance testers for the testing and maintenance of high voltage electrical equipment.",
        image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80",
        datasheet: ""
    },
    {
        id: 1709991234568,
        name: "DLRO10HD Low Resistance Ohmmeter",
        category: "Low Resistance",
        description: "Dual power 10 A low resistance ohmmeter for heavy duty applications.\n\nAugmenting Megger’s DLRO10 and 10X range the DLRO10HD combines ultimate simplicity of operation with a rugged IP65 case designed for stable ground and bench operation.",
        image: "https://images.unsplash.com/photo-1581092335397-9583aa9226b8?auto=format&fit=crop&q=80",
        datasheet: ""
    },
    {
        id: 1709991234569,
        name: "TDR2000/3 Advanced Cable Fault",
        category: "Cable Fault",
        description: "The TDR2000/3 is a highly portable, high resolution, compact, dual channel time domain reflectometer with a large colour screen for locating faults on paired metallic cables.",
        image: "https://images.unsplash.com/photo-1580894742597-87bc8789db3d?auto=format&fit=crop&q=80",
        datasheet: ""
    }
];

const DB_KEY = 'megger_products_db';

class DataStore {
    static init() {
        if (!localStorage.getItem(DB_KEY)) {
            localStorage.setItem(DB_KEY, JSON.stringify(DEFAULT_PRODUCTS));
            console.log('Database initialized with default data.');
        }
    }

    static getAll() {
        this.init();
        return JSON.parse(localStorage.getItem(DB_KEY) || '[]');
    }

    static getById(id) {
        const products = this.getAll();
        return products.find(p => p.id == id);
    }

    static add(product) {
        const products = this.getAll();
        product.id = Date.now();

        // Simulating Image Path (Since we can't upload files in static mode, we use a placeholder or the input if it was a URL)
        // For local file inputs, we can't store the file itself easily in localStorage without Base64, which might be heavy.
        // For this prototype, we'll try to read the file as DataURL if possible, or just use a placeholder.

        products.push(product);
        localStorage.setItem(DB_KEY, JSON.stringify(products));
        return product;
    }

    static delete(id) {
        let products = this.getAll();
        products = products.filter(p => p.id != id);
        localStorage.setItem(DB_KEY, JSON.stringify(products));
    }
}

// Global accessor
window.MeggerStore = DataStore;
window.MeggerStore.init();
