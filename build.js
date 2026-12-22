// Gộp site/index.html + data.js + app.js thành 1 file HTML độc lập để chia sẻ.
// Chạy: node build.js  → tạo english-for-banking.html
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'site');
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const inline = f => '<script>\n' + read(f).replace(/<\/script/gi, '<\\/script') + '\n</script>';
let html = read('index.html')
  .replace('<script src="data.js"></script>', () => inline('data.js'))
  .replace('<script src="vi.js"></script>', () => inline('vi.js'))
  .replace('<script src="app.js"></script>', () => inline('app.js'));
if (/src="(data|vi|app)\.js"/.test(html)) throw new Error('Chưa gộp được script');
fs.writeFileSync(path.join(__dirname, 'english-for-banking.html'), html);
console.log('Đã tạo english-for-banking.html (' + Math.round(html.length / 1024) + ' KB)');
