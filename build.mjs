// Gộp mọi thứ thành một file index.html chạy offline (Windows/macOS/Linux).
// Thứ tự trong file quyết định thứ tự tải: app -> ảnh nền -> ảnh biển báo -> từng ảnh đề.
// Nhờ vậy mạng chậm vẫn mở được app sau vài trăm KB, không phải đợi đủ ~14 MB.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));

// Ảnh đề lấy thẳng từ img/. Không cần chạy gen50.py: bảng chia chương trong đó đã cũ, chạy lại sẽ ghi đè sai src/data50.js
if (!existsSync('img')) { console.error('Thiếu thư mục img/: hãy giải nén assets/img.zip trước.'); process.exit(1); }
const nums = readdirSync('img').filter(f => /^\d+\.jpg$/.test(f)).map(f => parseInt(f)).sort((a, b) => a - b);
const b64 = f => readFileSync(f).toString('base64');

// Tách mảng ảnh biển báo (IM) khỏi mã chạy app; src/signdata.js giữ nguyên
let signs = '';
const splitSigns = { name: 'split-signs', setup(b) {
  b.onLoad({ filter: /signdata\.js$/ }, a => {
    const s = readFileSync(a.path, 'utf8'), k = 'export const IM=', i = s.indexOf(k);
    if (i < 0) throw new Error('Không tìm thấy "' + k + '" trong signdata.js');
    signs = s.slice(i + k.length).trim().replace(/;$/, '');
    return { contents: s.slice(0, i) + 'export const IM=window.__SIGN;', loader: 'js' };
  });
} };
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', outfile: 'dist.js', logLevel: 'warning', plugins: [splitSigns] });
if (JSON.parse(signs).length < 1) throw new Error('Thiếu ảnh biển báo');

const esc = s => s.replace(/<\/script/gi, '<\\/script');
const bg = (sel, f) => `${sel}{background-image:url(data:image/webp;base64,${b64('assets/bg/' + f + '.webp')})}`;
const L = ':root[data-th=light] #bg::before';
const bgCss = '<style>#bg::before{animation:bgin .6s}' +
  '@media (orientation:landscape){' + bg('#bg::before', 'ngang-toi') + bg(L, 'ngang-sang') + '}' +
  '@media (orientation:portrait){' + bg('#bg::before', 'doc-toi') + bg(L, 'doc-sang') + '}</style>';
const parts = {
  '<!--DATA0-->': `<script>window.__SIGN=[];window.__IMG={};window.__IMGN=${JSON.stringify(nums)}</script>`,
  '<!--BUNDLE-->': `<script>${esc(readFileSync('dist.js', 'utf8'))}</script>`,
  '<!--BG-->': bgCss,
  '<!--SIGNS-->': `<script>__SIGN.push(...${signs})</script>`,
  '<!--IMGS-->': nums.map(n => `<script>__IMG[${n}]="data:image/jpeg;base64,${b64(`img/${n}.jpg`)}"</script>`).join('\n')
};
let html = readFileSync('template.html', 'utf8');
for (const [k, v] of Object.entries(parts)) {
  if (html.split(k).length !== 2) throw new Error('template.html phải có đúng một ' + k);
  html = html.replace(k, () => v);
}
writeFileSync('index.html', html);
console.log(`index.html ${(html.length / 1048576).toFixed(1)} MB, ${nums.length} ảnh đề, app dùng được sau ${Math.round(html.indexOf('<style>#bg::before') / 1024)} KB (chưa nén)`);
