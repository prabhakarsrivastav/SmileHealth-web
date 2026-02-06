
import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const input = path.join(__dirname, '..', 'public', 'loading-logo.png');
const output = path.join(__dirname, '..', 'public', 'loading-logo-small.png');

sharp(input)
    .resize(150)
    .png({ quality: 80 })
    .toFile(output)
    .then(info => {
        console.log('✅ Created loading-logo-small.png:', info.size / 1024, 'KB');
    })
    .catch(err => {
        console.error('Error:', err);
    });
