/**
 * Image Optimization Script
 * 
 * Converts and compresses all images in src/assets to WebP format
 * Run with: node scripts/optimize-images.mjs
 * 
 * Prerequisites: npm install sharp glob
 */

import sharp from 'sharp';
import { glob } from 'glob';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ASSETS_DIR = path.join(__dirname, '..', 'src', 'assets');
const OUTPUT_DIR = path.join(__dirname, '..', 'src', 'assets-optimized');

// Configuration
const CONFIG = {
    // Maximum dimensions for different image types
    hero: { width: 1200, height: 800 },
    thumbnail: { width: 400, height: 300 },
    logo: { width: 200, height: 200 },
    default: { width: 800, height: 600 },

    // Quality settings (0-100)
    quality: {
        webp: 80,
        jpeg: 85,
        png: 90
    },

    // Skip files larger than this after optimization (in KB)
    maxSizeKB: 150
};

async function optimizeImage(inputPath, outputPath, options = {}) {
    try {
        const stats = fs.statSync(inputPath);
        const originalSizeKB = stats.size / 1024;

        // Determine max dimensions based on filename
        let maxDimensions = CONFIG.default;
        const filename = path.basename(inputPath).toLowerCase();

        if (filename.includes('hero') || filename.includes('family') || filename.includes('senior') || filename.includes('kid')) {
            maxDimensions = CONFIG.hero;
        } else if (filename.includes('logo')) {
            maxDimensions = CONFIG.logo;
        } else if (filename.includes('thumb') || filename.includes('icon')) {
            maxDimensions = CONFIG.thumbnail;
        }

        // Get image metadata
        const metadata = await sharp(inputPath).metadata();

        // Calculate resize dimensions (maintain aspect ratio)
        let resizeOptions = {};
        if (metadata.width > maxDimensions.width || metadata.height > maxDimensions.height) {
            resizeOptions = {
                width: maxDimensions.width,
                height: maxDimensions.height,
                fit: 'inside',
                withoutEnlargement: true
            };
        }

        // Determine output format
        const ext = path.extname(inputPath).toLowerCase();
        const outputExt = '.webp';
        const finalOutputPath = outputPath.replace(/\.[^.]+$/, outputExt);

        // Create output directory if needed
        const outputDir = path.dirname(finalOutputPath);
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        // Process the image
        let pipeline = sharp(inputPath);

        if (Object.keys(resizeOptions).length > 0) {
            pipeline = pipeline.resize(resizeOptions);
        }

        // Convert to WebP
        await pipeline
            .webp({ quality: CONFIG.quality.webp })
            .toFile(finalOutputPath);

        const newStats = fs.statSync(finalOutputPath);
        const newSizeKB = newStats.size / 1024;
        const savings = ((originalSizeKB - newSizeKB) / originalSizeKB * 100).toFixed(1);

        console.log(`✅ ${path.basename(inputPath)}`);
        console.log(`   ${originalSizeKB.toFixed(0)}KB → ${newSizeKB.toFixed(0)}KB (${savings}% smaller)`);

        return {
            input: inputPath,
            output: finalOutputPath,
            originalSize: originalSizeKB,
            newSize: newSizeKB,
            savings: parseFloat(savings)
        };
    } catch (error) {
        console.error(`❌ Error processing ${inputPath}:`, error.message);
        return null;
    }
}

async function main() {
    console.log('🖼️  Image Optimization Script');
    console.log('============================\n');

    // Find all images
    const patterns = [
        '**/*.jpg',
        '**/*.jpeg',
        '**/*.png',
        '**/*.webp'
    ];

    let allFiles = [];
    for (const pattern of patterns) {
        const files = await glob(pattern, { cwd: ASSETS_DIR, absolute: false });
        allFiles = [...allFiles, ...files];
    }

    console.log(`Found ${allFiles.length} images to process\n`);

    // Process each image
    const results = [];
    for (const file of allFiles) {
        const inputPath = path.join(ASSETS_DIR, file);
        const outputPath = path.join(OUTPUT_DIR, file);

        const result = await optimizeImage(inputPath, outputPath);
        if (result) {
            results.push(result);
        }
    }

    // Summary
    console.log('\n============================');
    console.log('📊 Summary');
    console.log('============================');

    const totalOriginal = results.reduce((sum, r) => sum + r.originalSize, 0);
    const totalNew = results.reduce((sum, r) => sum + r.newSize, 0);
    const totalSavings = totalOriginal - totalNew;

    console.log(`Total images processed: ${results.length}`);
    console.log(`Original size: ${(totalOriginal / 1024).toFixed(2)} MB`);
    console.log(`Optimized size: ${(totalNew / 1024).toFixed(2)} MB`);
    console.log(`Total savings: ${(totalSavings / 1024).toFixed(2)} MB (${(totalSavings / totalOriginal * 100).toFixed(1)}%)`);

    console.log(`\n✨ Optimized images saved to: ${OUTPUT_DIR}`);
    console.log('\nNext steps:');
    console.log('1. Review the optimized images in assets-optimized/');
    console.log('2. If satisfied, replace src/assets with the optimized versions');
    console.log('3. Update imports in your components to use .webp extensions');
}

main().catch(console.error);
