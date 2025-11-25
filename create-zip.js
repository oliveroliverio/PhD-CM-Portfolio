const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('Creating project archive...');

try {
  // Install archiver if not present
  console.log('Installing archiver...');
  execSync('npm install archiver --save-dev', { stdio: 'inherit' });

  const archiver = require('archiver');
  const output = fs.createWriteStream(path.join(__dirname, 'oliverse-alpha-portfolio.zip'));
  const archive = archiver('zip', { zlib: { level: 9 } });

  output.on('close', () => {
    console.log(`\n✅ Archive created successfully!`);
    console.log(`📦 Total size: ${(archive.pointer() / 1024 / 1024).toFixed(2)} MB`);
    console.log(`📁 File: oliverse-alpha-portfolio.zip`);
  });

  archive.on('error', (err) => {
    throw err;
  });

  archive.pipe(output);

  // Add all files except node_modules and other build artifacts
  archive.glob('**/*', {
    cwd: __dirname,
    ignore: [
      'node_modules/**',
      'dist/**',
      'dist-ssr/**',
      '.git/**',
      '*.zip',
      'create-zip.js',
      '*.log',
      '.DS_Store',
      'oliverse-alpha-portfolio.zip'
    ]
  });

  archive.finalize();
} catch (error) {
  console.error('Error creating archive:', error);
  process.exit(1);
}
