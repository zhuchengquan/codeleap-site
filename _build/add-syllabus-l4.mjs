import fs from 'node:fs';

const page = 'course-l4.html';
const mods = [
  { name: 'C++ 语法与 STL', range: '第 1–10 课', lessons: [
    ['第一个 C++ 程序', '编译运行 Hello, World，认出 main 与 return 0'],
    ['变量与类型', 'int、long long、double、char 各建一个，做一次溢出实验'],
    ['输入输出', '用 cin / cout 读三个数并求和'],
    ['条件与循环', '判断闰年，打印 1 到 n'],
    ['数组', '存 10 个数，求最大值与下标'],
    ['字符串', '读入一个单词，输出长度与首字母'],
    ['vector', '用 push_back 存不定长数据，遍历输出'],
    ['sort', '把 8 个成绩从高到低排序'],
    ['STL 容器', '用 set 去重、用 map 统计单词次数'],
    ['模块小测', '5 道 CSP-J 第一题难度题，限时 60 分钟'],
  ] },
  { name: '排序、二分与模拟', range: '第 11–18 课', lessons: [
    ['冒泡排序', '手写一遍，数出比较与交换次数'],
    ['选择与插入排序', '比较三种排序在不同数据上的表现'],
    ['结构体排序', '按总分排序，总分相同按学号'],
    ['二分查找', '在有序数组里找目标，输出下标'],
    ['二分答案', '求「最小可行值」：砍树与分巧克力'],
    ['前缀和', '预处理后 O(1) 求区间和'],
    ['差分', '区间加同一个数，最后还原数组'],
    ['模拟', '按题意一步步模拟队列叫号与日期推移'],
  ] },
  { name: '递归与搜索', range: '第 19–30 课', lessons: [
    ['递归初识', '写阶乘与斐波那契，观察调用层数'],
    ['递归三要素', '终止条件、缩小规模、合并结果'],
    ['汉诺塔', '打印每一步移动，数出总步数'],
    ['全排列', '输出 1 到 n 的所有排列'],
    ['子集枚举', '每个元素选或不选，输出所有子集'],
    ['DFS 迷宫', '判断从起点能否走到终点'],
    ['DFS 连通块', '数出一张地图上有几个岛屿'],
    ['BFS 最短路', '求迷宫从起点到终点的最少步数'],
    ['队列', '手写队列，理解先进先出'],
    ['剪枝', '提前排除不可能的分支，减少搜索量'],
    ['记忆化', '用数组存已算结果，避免重复递归'],
    ['模块小测', '搜索三题限时 90 分钟'],
  ] },
  { name: '动态规划入门', range: '第 31–40 课', lessons: [
    ['递推', '爬楼梯：每次 1 或 2 阶，求方案数'],
    ['01 背包', '每件物品选或不选，求最大价值'],
    ['完全背包', '每种物品无限件，求最大价值'],
    ['最长上升子序列', '先写 O(n²)，再观察优化空间'],
    ['最长公共子序列', '两个字符串的最长公共部分'],
    ['区间 DP', '合并石子：最后一次合并的位置'],
    ['树形 DP 初识', '选或不选节点，父子不能同时选'],
    ['状态设计', '用几维数组表示「考虑到哪、还剩多少」'],
    ['空间优化', '用滚动数组把一维压掉'],
    ['模块小测', 'DP 三题，写出状态转移方程再写代码'],
  ] },
  { name: '真题与模拟赛讲评', range: '第 41–48 课', lessons: [
    ['读题训练', '圈出数据范围、输入输出格式与边界'],
    ['样例验证', '手算样例，列出检查表'],
    ['暴力拿分', '先写能过小数据的版本，拿稳部分分'],
    ['对拍', '用暴力程序验证优化程序的正确性'],
    ['模拟赛一', '3 题 2 小时，按比赛规则提交'],
    ['模拟赛二', '3 题 2 小时，换一套题再打'],
    ['讲评与订正', '每题写一句错因与下次动作'],
    ['结课展示', '复盘一场比赛：时间分配、取舍、检查'],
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
    <p>每一节课都对应一个能提交的动作：写出来、造数据、验样例、算复杂度。不按「讲完一章再练」，讲一段就上手一段。</p>
  </div>
  <div class="syllabus">
${rows}
  </div>
  <p class="syl-note">第 45、46 课是两场完整模拟赛，按 CSP-J 规则计时与提交；赛后不只报分数，每题都要写「错因」与「下次先做什么」。</p>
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
console.log('course-l4 syllabus: 48 lessons inserted');
