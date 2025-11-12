const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const imagesDir = path.join(__dirname, 'src', 'images');
const outputDir = path.join(__dirname, 'src', 'images', 'compressed');

// Create compressed directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function compressImage(inputPath, outputPath) {
  try {
    const stats = fs.statSync(inputPath);
    const originalSize = stats.size;
    
    // Get image metadata
    const metadata = await sharp(inputPath).metadata();
    
    // Determine quality based on file size
    let quality = 85;
    if (originalSize > 2000000) { // > 2MB
      quality = 75;
    } else if (originalSize > 1000000) { // > 1MB
      quality = 80;
    }
    
    // Resize if image is too large (max width 1920px for web)
    let pipeline = sharp(inputPath);
    
    if (metadata.width > 1920) {
      pipeline = pipeline.resize(1920, null, {
        withoutEnlargement: true,
        fit: 'inside'
      });
    }
    
    // Compress the image
    await pipeline
      .jpeg({ 
        quality: quality,
        mozjpeg: true,
        progressive: true
      })
      .toFile(outputPath);
    
    const newStats = fs.statSync(outputPath);
    const newSize = newStats.size;
    const reduction = ((originalSize - newSize) / originalSize * 100).toFixed(2);
    
    console.log(`✓ ${path.basename(inputPath)}`);
    console.log(`  Original: ${(originalSize / 1024).toFixed(2)} KB`);
    console.log(`  Compressed: ${(newSize / 1024).toFixed(2)} KB`);
    console.log(`  Reduction: ${reduction}%`);
    console.log('');
    
    return { originalSize, newSize, reduction };
  } catch (error) {
    console.error(`Error compressing ${inputPath}:`, error.message);
    return null;
  }
}

async function compressAllImages() {
  console.log('Starting image compression...\n');
  
  const files = fs.readdirSync(imagesDir);
  const imageFiles = files.filter(file => 
    /\.(jpg|jpeg|png)$/i.test(file) && !file.includes('compressed')
  );
  
  let totalOriginal = 0;
  let totalCompressed = 0;
  
  for (const file of imageFiles) {
    const inputPath = path.join(imagesDir, file);
    const outputPath = path.join(outputDir, file);
    
    const result = await compressImage(inputPath, outputPath);
    if (result) {
      totalOriginal += result.originalSize;
      totalCompressed += result.newSize;
    }
  }
  
  console.log('='.repeat(50));
  console.log('Compression Summary:');
  console.log(`Total Original Size: ${(totalOriginal / 1024).toFixed(2)} KB (${(totalOriginal / 1024 / 1024).toFixed(2)} MB)`);
  console.log(`Total Compressed Size: ${(totalCompressed / 1024).toFixed(2)} KB (${(totalCompressed / 1024 / 1024).toFixed(2)} MB)`);
  console.log(`Total Reduction: ${((totalOriginal - totalCompressed) / totalOriginal * 100).toFixed(2)}%`);
  console.log(`Space Saved: ${((totalOriginal - totalCompressed) / 1024).toFixed(2)} KB (${((totalOriginal - totalCompressed) / 1024 / 1024).toFixed(2)} MB)`);
  console.log('\nCompressed images saved to: src/images/compressed/');
  console.log('You can now replace the original images with the compressed ones.');
}

compressAllImages().catch(console.error);




