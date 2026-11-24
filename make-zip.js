const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const sourceDir = path.join(__dirname, 'android');
const outputZip = path.join(__dirname, 'mgh-pakistan-android-project.zip');

const zip = new AdmZip();

function addFilesRecursively(dir, zipPrefix = '') {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === '.npmkeep' || file === '.DS_Store' || file === 'build') continue;
    
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      const nextPrefix = zipPrefix ? `${zipPrefix}/${file}` : file;
      addFilesRecursively(fullPath, nextPrefix);
    } else {
      const content = fs.readFileSync(fullPath);
      // Clean forward-slash relative path
      const entryPath = zipPrefix ? zipPrefix.replace(/\\/g, '/') : '';
      zip.addFile(entryPath ? `${entryPath}/${file}` : file, content);
    }
  }
}

addFilesRecursively(sourceDir);

// Verify all entry names
const entries = zip.getEntries();
console.log(`Total ZIP entries: ${entries.length}`);
entries.forEach(e => {
  if (e.entryName.includes('\\')) {
    console.error('Found backslash entry:', e.entryName);
  }
});

zip.writeZip(outputZip);
console.log('ZIP successfully written to:', outputZip);
console.log('Size:', fs.statSync(outputZip).size, 'bytes');
