import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsDir = path.join(__dirname, '../src/assets');

async function convertPngsToWebp() {
  console.log('🖼️  Starting PNG to WebP conversion...');
  
  const findPngs = (dir) => {
    let files = [];
    const items = fs.readdirSync(dir);
    
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        files = files.concat(findPngs(fullPath));
      } else if (item.toLowerCase().endsWith('.png')) {
        files.push(fullPath);
      }
    }
    
    return files;
  };
  
  const pngFiles = findPngs(assetsDir);
  console.log(`Found ${pngFiles.length} PNG files to convert`);
  
  let converted = 0;
  let skipped = 0;
  
  for (const pngFile of pngFiles) {
    const webpFile = pngFile.replace(/\.png$/i, '.webp');
    
    // Skip if WebP already exists
    if (fs.existsSync(webpFile)) {
      console.log(`⏭️  Skipped: ${path.relative(assetsDir, pngFile)} (WebP exists)`);
      skipped++;
      continue;
    }
    
    try {
      const stats = fs.statSync(pngFile);
      const sizeBefore = stats.size / 1024 / 1024; // MB
      
      await sharp(pngFile)
        .webp({ quality: 80 })
        .toFile(webpFile);
      
      const statsAfter = fs.statSync(webpFile);
      const sizeAfter = statsAfter.size / 1024 / 1024; // MB
      const savings = (((sizeBefore - sizeAfter) / sizeBefore) * 100).toFixed(1);
      
      console.log(`✅ Converted: ${path.relative(assetsDir, pngFile)}`);
      console.log(`   Size: ${sizeBefore.toFixed(2)}MB → ${sizeAfter.toFixed(2)}MB (${savings}% smaller)`);
      
      converted++;
    } catch (error) {
      console.error(`❌ Error converting ${path.relative(assetsDir, pngFile)}:`, error.message);
    }
  }
  
  console.log(`\n✨ Conversion complete!`);
  console.log(`   Converted: ${converted}`);
  console.log(`   Skipped: ${skipped}`);
  console.log(`\n📝 Next: Update imports to use .webp files`);
}

convertPngsToWebp().catch(console.error);
