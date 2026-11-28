import fs from 'node:fs';

for (const [file, prefix] of [['course-l1.html', 'l1'], ['course-l2.html', 'l2'], ['course-l3.html', 'l3'], ['course-l4.html', 'l4']]) {
  let html = fs.readFileSync(file, 'utf8');
  if (!html.includes('class="syl-row"')) throw new Error(`${file}: no syllabus rows`);
  if (/class="syl-row" id="/.test(html)) { console.log(`${file}: ids already present`); continue; }
  let n = 0;
  html = html.replace(/<div class="syl-row">/g, () => {
    n += 1;
    return `<div class="syl-row" id="${prefix}-${String(n).padStart(2, '0')}">`;
  });
  if (n !== 48) throw new Error(`${file}: expected 48 rows, got ${n}`);
  html = html.replace('.syl-row{display:grid;', '.syl-row{display:grid;scroll-margin-top:96px;');
  fs.writeFileSync(file, html, 'utf8');
  console.log(`${file}: 48 row ids added`);
}
