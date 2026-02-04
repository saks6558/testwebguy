const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

// Ensure Uploads Directory Exists
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Memory Storage (for processing before saving)
const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,
    limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

// Middleware to process files (images to WebP, others saved as is)
const processImage = async (req, res, next) => {
    if (!req.files || Object.keys(req.files).length === 0) {
        return next();
    }

    try {
        for (const key in req.files) {
            const files = req.files[key];
            for (const file of files) {
                // Determine file extension and name
                const ext = path.extname(file.originalname).toLowerCase();
                const sanitizedBase = path.basename(file.originalname, ext).replace(/[^a-z0-9]/gi, '-').toLowerCase();
                const filename = `${sanitizedBase}-${Date.now()}${key === 'image' ? '.webp' : ext}`;
                const outputPath = path.join('uploads', filename);

                if (key === 'image' && ['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
                    // Process Image
                    await sharp(file.buffer)
                        .resize(1200, null, { withoutEnlargement: true })
                        .webp({ quality: 80 })
                        .toFile(outputPath);
                } else {
                    // Save other files (like PDF) as is
                    fs.writeFileSync(outputPath, file.buffer);
                }

                // Update file info for downstream use
                file.filename = filename;
                file.path = outputPath;
            }
        }
        next();
    } catch (err) {
        console.error('File Processing Error:', err);
        next();
    }
};

module.exports = {
    upload,
    processImage
};
