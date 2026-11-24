const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const sourceDir = path.join(__dirname, 'android');
const outputZip = path.join(__dirname, 'mgh-pakistan-android-project.zip');

console.log('Source Directory:', sourceDir);
console.log('Output ZIP:', outputZip);

if (fs.existsSync(outputZip)) {
  fs.unlinkSync(outputZip);
}

const output = fs.createWriteStream(outputZip);
const archive = archiver('zip', {
  zlib: { level: 9 }
});

output.on('close', () => {
  console.log(`Success! Created clean ZIP: ${archive.pointer()} total bytes`);
  console.log('Output file:', outputZip);
});

archive.on('warning', (err) => {
  if (err.code === 'ENOENT') {
    console.warn(err);
  } else {
    throw err;
  }
});

archive.on('error', (err) => {
  throw err;
});

archive.pipe(output);

// Recursively add files with clean forward slashes and no leading slash
function addDirectory(dir, zipPrefix = '') {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === '.npmkeep' || file === '.DS_Store' || file === 'build') continue;
    
    const fullPath = path.join(dir, file);
    const relPath = zipPrefix ? `${zipPrefix}/${file}` : file;
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      addDirectory(fullPath, relPath);
    } else {
      // Ensure forward slashes
      const cleanEntryName = relPath.replace(/\\/g, '/');
      const isExecutable = file === 'gradlew';
      archive.file(fullPath, {
        name: cleanEntryName,
        mode: isExecutable ? 0o755 : 0o644
      });
    }
  }
}

addDirectory(sourceDir);
archive.finalize();
