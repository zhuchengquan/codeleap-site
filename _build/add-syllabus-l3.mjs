import fs from 'node:fs';

const page = 'course-l3.html';
const mods = [
  { name: 'Python 基础语法', range: '第 1–12 课', lessons: [
    ['第一个程序', '用 print 输出三行，认识缩进'],
    ['变量与类型', 'int、str、float 各建一个，打印类型'],
    ['输入', '用 input 读取名字并打招呼'],
    ['算术与优先级', '算三个数的平均分，用括号改变结果'],
    ['比较与布尔', '判断成绩是否及格，输出 True / False'],
    ['if 分支', '按分数给出三档评价'],
    ['if-elif-else', '四个分数区间不重叠、不遗漏'],
    ['while 循环', '猜数字，最多 5 次机会'],
    ['for 与 range', '打印 1 到 100 的偶数和'],
    ['循环嵌套', '打印九九乘法表'],
    ['报错阅读', '故意写错一行，从最后一行开始定位'],
    ['模块小作品', '命令行口算练习器：出题、判分、计正确率'],
  ] },
  { name: '流程控制与函数', range: '第 13–24 课', lessons: [
    ['函数定义', 'def 一个打招呼函数，调用三次'],
    ['参数', '把名字传进去，换一句问候'],
    ['返回值', '写 add(a, b) 返回两数之和'],
    ['作用域', '函数内外的同名变量互不影响'],
    ['默认参数', '写 power(x, n=2)，不传 n 也能算平方'],
    ['函数复用', '把「判断及格」收成一个函数'],
    ['循环调用函数', '每个分数都过一遍判断函数'],
    ['模块化', '把口算器拆成出题、判分两个函数'],
    ['异常初识', '用 try / except 处理输入的不是数字'],
    ['调试打印', '在三个位置加 print，找出循环停不下来的原因'],
    ['代码注释', '给三个函数各写一句说明'],
    ['模块小作品', '成绩统计器：平均分、最高分、及格人数'],
  ] },
  { name: '字符串、列表与字典', range: '第 25–34 课', lessons: [
    ['字符串切片', '取名字前两个字、后两个字'],
    ['字符串方法', '去空格、转大小写、替换错字'],
    ['列表增删', '待办清单添加一项、删掉一项'],
    ['列表遍历', '逐项打印，并自动编号'],
    ['列表排序', '把 8 个分数从高到低排好'],
    ['字典初识', '建立「姓名 → 分数」的对应'],
    ['字典遍历', '打印每个人和对应的分数'],
    ['嵌套结构', '列表里放字典，存三个学生的信息'],
    ['统计', '用字典统计一段话里每个字出现几次'],
    ['模块小作品', '家庭记账本：记录、汇总、按类别统计'],
  ] },
  { name: 'Turtle 与 Pygame 实战', range: '第 35–42 课', lessons: [
    ['Turtle 初识', '画一条线、一个正方形'],
    ['循环画图', '用循环画正十二边形和螺旋'],
    ['颜色与填充', '给三个图形上不同颜色'],
    ['Pygame 窗口', '创建 800×600 窗口，画一个矩形'],
    ['键盘控制', '方向键移动方块，松开即停'],
    ['碰撞检测', '方块碰到边界就停住'],
    ['精灵与帧率', '用 clock 把循环稳定在 60 帧'],
    ['模块小作品', '贪吃蛇第一版：移动、吃食物、变长'],
  ] },
  { name: '综合项目与上台演示', range: '第 43–48 课', lessons: [
    ['选题与拆解', '从三个题目里选一个，画功能清单'],
    ['数据结构设计', '决定用列表还是字典存数据'],
    ['搭第一版', '先跑通核心循环，不加界面'],
    ['调试与测试', '设计 5 个测试用例，逐个跑过'],
    ['上台彩排', '讲清楚「报错怎么读、怎么改」'],
    ['结课展示', '完整演示并回答三个提问'],
  ] },
];

let n = 0;
const rows = mods.map((m) => {
  const head = `<div class="syl-mod"><b>模块 · ${m.name}</b><em>${m.range}</em></div>`;
  const body = m.lessons.map(([title, out]) => {
    n += 1;
    const no = String(n).padStart(2, '0');
    return `<div class="syl-row"><i>${no}</i><div><b>${title}</b><p>${out}</p></div></div>`;
  }).join('\n');
  return head + '\n' + body;
}).join('\n');

if (n !== 48) throw new Error(`expected 48 lessons, got ${n}`);

const css = `<style id="syllabus-css">
.syllabus{margin-top:18px;border:1px solid var(--stroke);border-radius:var(--radius);overflow:hidden;background:var(--glass-2);box-shadow:var(--shadow)}
.syl-mod{display:flex;align-items:baseline;gap:10px;padding:12px 18px;background:rgba(43,123,243,.08);border-top:1px solid var(--stroke)}
.syl-mod:first-child{border-top:0}
.syl-mod b{font-size:13.5px}
.syl-mod em{margin-left:auto;font-style:normal;font-size:12px;color:var(--muted)}
.syl-row{display:grid;grid-template-columns:46px 1fr;gap:10px;padding:10px 18px;border-top:1px solid var(--stroke)}
.syl-row i{font-style:normal;font-family:"JetBrains Mono",monospace;font-size:12px;color:var(--accent);padding-top:2px}
.syl-row b{display:block;font-size:13.5px;line-height:1.4}
.syl-row p{margin:3px 0 0;font-size:12.5px;line-height:1.65;color:var(--muted)}
.syl-note{margin:12px 2px 0;font-size:12.5px;line-height:1.7;color:var(--faint)}
@media(max-width:520px){.syl-row{grid-template-columns:36px 1fr;padding:10px 14px}.syl-mod{padding:11px 14px}.syl-mod em{display:none}}
</style>`;

const sec = `<section class="sec" id="syllabus">
  <div class="sec-head">
    <span>逐课表</span>
    <h2>48 节课，一节一行</h2>
    <p>从 print 到能跑的小游戏，每节课都以「这段代码能做什么」收尾；报错不跳过，当堂读最后一行。</p>
  </div>
  <div class="syllabus">
${rows}
  </div>
  <p class="syl-note">每节课的代码与讲义都在平台当天下发；课上不要求背语法，要求能看着报错说出「哪一行、什么错、怎么改」。</p>
</section>

`;

let html = fs.readFileSync(page, 'utf8');
if (html.includes('id="syllabus"')) throw new Error('syllabus already present');
if (!html.includes('</style>')) throw new Error('style block missing');
html = html.replace('</style>', css + '\n</style>');
const re = /<section class="sec">\s*<div class="sec-head">\s*<span>会做出什么<\/span>/;
if (!re.test(html)) throw new Error('anchor for 会做出什么 not found');
html = html.replace(re, sec + '<section class="sec">\n    <div class="sec-head">\n      <span>会做出什么</span>');
fs.writeFileSync(page, html, 'utf8');
console.log('course-l3 syllabus: 48 lessons inserted');
