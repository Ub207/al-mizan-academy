// Build the dependency-free Netlify public site from an explicit allowlist.
const fs = require('fs');
const path = require('path');

const root = __dirname;
const publish = path.join(root, 'dist');
const publicFiles = [
  'index.html',
  'favicon.ico',
  'robots.txt',
  'sitemap.xml',
  'online-quran-classes-uk/index.html',
  'assets/apple-touch-icon.png',
  'assets/favicon-32x32.png',
  'assets/favicon-48x48.png',
  'assets/icon-192.png',
  'assets/og-cover.jpg',
  'assets/teacher.jpg',
  'assets/teacher.webp',
  'assets/teacher-400.jpg',
  'assets/teacher-400.webp',
  'assets/teacher-600.jpg',
  'assets/teacher-600.webp',
  'assets/videos/teacher-intro.mp4',
];

fs.rmSync(publish, { recursive: true, force: true });
fs.mkdirSync(publish, { recursive: true });

for (const relativeFile of publicFiles) {
  const source = path.join(root, relativeFile);
  if (!fs.statSync(source).isFile()) throw new Error(`Missing public file: ${relativeFile}`);
  const destination = path.join(publish, relativeFile);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination);
}

fs.writeFileSync(path.join(publish, '_headers'),
  '/sitemap.xml\n' +
  '  Content-Type: application/xml; charset=UTF-8\n\n' +
  '/robots.txt\n' +
  '  Content-Type: text/plain; charset=UTF-8\n',
  'utf8');

console.log(`Built ${publicFiles.length} approved public files in ${publish}`);
