// Gộp src/main.js + template.html + imgs.js -> index.html (chạy được trên Windows/macOS/Linux)
import { build } from 'esbuild';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));
// imgs.js tạo thẳng từ img/. Không cần chạy gen50.py: bảng chia chương trong đó đã cũ, chạy lại sẽ ghi đè sai src/data50.js
if (!existsSync('imgs.js')) {
  if (!existsSync('img')) { console.error('Thiếu thư mục img/: hãy giải nén assets/img.zip trước.'); process.exit(1); }
  const nums = readdirSync('img').filter(f => /^\d+\.jpg$/.test(f)).map(f => parseInt(f)).sort((a, b) => a - b);
  const im = Object.fromEntries(nums.map(n => [n, 'data:image/jpeg;base64,' + readFileSync(`img/${n}.jpg`).toString('base64')]));
  writeFileSync('imgs.js', 'window.__IMG=' + JSON.stringify(im) + ';');
}
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', outfile: 'dist.js', logLevel: 'warning' });
const js = readFileSync('dist.js', 'utf8').replaceAll('</script>', '<\/script>');
const html = readFileSync('template.html', 'utf8')
  .replace('/*IMGS*/', () => readFileSync('imgs.js', 'utf8'))
  .replace('/*BUNDLE*/', () => js);
writeFileSync('index.html', html);
console.log('index.html', (html.length / 1048576).toFixed(1) + ' MB');
