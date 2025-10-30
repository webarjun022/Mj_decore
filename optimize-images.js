const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Define input and output directories
const inputDir = path.join(__dirname, 'public/images');
const outputDir = path.join(__dirname, 'public/optimized-images');

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Supported image formats
const imageFormats = ['.jpg', '.jpeg', '.png', '.webp'];

// Function to compress and convert images
async function compressImage(inputPath, outputPath) {
  try {
    const ext = path.extname(inputPath).toLowerCase();
    const outputPathWebp = outputPath.replace(/\.[^/.]+$/, '.webp');
    
    // Convert to WebP with different quality settings
    await sharp(inputPath)
      .webp({ quality: 70, effort: 6 })
      .toFile(outputPathWebp);
    
    // Also create a compressed version of the original format
    if (ext === '.jpg' || ext === '.jpeg') {
      await sharp(inputPath)
        .jpeg({ quality: 70, mozjpeg: true })
        .toFile(outputPath);
    } else if (ext === '.png') {
      await sharp(inputPath)
        .png({ quality: 70, compressionLevel: 9 })
        .toFile(outputPath);
    }
    
    console.log(`Optimized: ${path.basename(inputPath)}`);
  } catch (error) {
    console.error(`Error processing ${inputPath}:`, error);
  }
}

// Process all images in the directory
async function processImages() {
  try {
    const files = fs.readdirSync(inputDir);
    
    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (imageFormats.includes(ext)) {
        const inputPath = path.join(inputDir, file);
        const outputPath = path.join(outputDir, file);
        await compressImage(inputPath, outputPath);
      }
    }
    
    console.log('\nImage optimization complete!');
    console.log(`Original images: ${files.length}`);
    
    // Count optimized images
    const optimizedFiles = fs.readdirSync(outputDir);
    console.log(`Optimized images: ${optimizedFiles.length}`);
    
    // Calculate total size savings
    const originalSize = getDirectorySize(inputDir);
    const optimizedSize = getDirectorySize(outputDir);
    const savings = ((originalSize - optimizedSize) / originalSize * 100).toFixed(2);
    
    console.log(`\nSize before: ${formatFileSize(originalSize)}`);
    console.log(`Size after:  ${formatFileSize(optimizedSize)}`);
    console.log(`Total savings: ${savings}%`);
    
  } catch (error) {
    console.error('Error processing images:', error);
  }
}

// Helper function to get directory size
function getDirectorySize(dir) {
  const files = fs.readdirSync(dir);
  let size = 0;
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isFile()) {
      size += stat.size;
    }
  });
  
  return size;
}

// Helper function to format file size
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Run the script
processImages();
