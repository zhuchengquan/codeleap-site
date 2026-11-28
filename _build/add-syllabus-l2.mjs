import fs from 'node:fs';

const page = 'course-l2.html';
const mods = [
  { name: '变量与数据', range: '第 1–10 课', lessons: [
    ['变量是什么', '建一个「分数」变量，点按钮加 1'],
    ['变量命名', '区分「分数」与「生命」，改一个不影响另一个'],
    ['显示与隐藏', '舞台上只显示需要看的数据'],
    ['初始化', '绿旗点时把分数归零'],
    ['计数循环', '用变量控制循环次数'],
    ['计时器', '用计时变量做 30 秒倒计时'],
    ['数据比较', '分数大于 10 才进入下一关'],
    ['随机与概率', '用随机数做骰子，记录每个点数出现几次'],
    ['变量作用范围', '两个角色各有一个「生命」，互不干扰'],
    ['模块小作品', '计分小游戏：点击目标得分，30 秒结算'],
  ] },
  { name: '列表与函数封装', range: '第 11–22 课', lessons: [
    ['列表是什么', '建一个「单词表」，添加与删除'],
    ['读取列表', '按编号取出第 1、2、3 项'],
    ['遍历列表', '把列表每一项依次念出来'],
    ['列表与随机', '从名单里随机抽一个名字'],
    ['查找', '在列表里找「苹果」，返回它的位置'],
    ['自制积木', '把「画正方形」收成一个自制积木'],
    ['带参数的自制积木', '传一个「边长」，画不同大小的正方形'],
    ['函数复用', '用同一个积木画三座不同大小的房子'],
    ['函数与事件', '点击按钮调用积木，不再重复写代码'],
    ['排序初识', '把 5 个数字按从小到大排好'],
    ['词频统计', '统计一段话里「的」出现几次'],
    ['模块小作品', '点名器 + 单词本，两个小工具合成一个'],
  ] },
  { name: '克隆与多分支逻辑', range: '第 23–32 课', lessons: [
    ['克隆自己', '点一次生成一个分身'],
    ['克隆体启动', '每个分身执行同样的动作'],
    ['克隆数量控制', '最多 20 个，超过就停止'],
    ['克隆体生命周期', '碰到边缘就删除自己'],
    ['随机出洞', '地鼠在 9 个洞里随机出现'],
    ['多分支判断', '根据分数给三种不同评价'],
    ['与 / 或 / 不', '同时满足两个条件才加分'],
    ['双人对战', '两个玩家各自计分，先到 10 分获胜'],
    ['状态机初识', '用「游戏状态」变量切换开始、进行、结束'],
    ['模块小作品', '打地鼠：随机出洞、限时计分、三档评价'],
  ] },
  { name: '传感器与体感输入', range: '第 33–40 课', lessons: [
    ['摄像头初识', '打开摄像头，看到自己的画面'],
    ['体感侦测', '手在镜头前移动，角色跟着动'],
    ['视频透明', '把背景换成摄像头画面，做体感舞台'],
    ['声音输入', '对着麦克风吹气，让气球变大'],
    ['音量阈值', '声音超过 60 才触发'],
    ['硬件连接', '认识主板、光线传感器与灯'],
    ['光控灯', '遮住传感器灯亮，松开灯灭'],
    ['模块小作品', '智能小夜灯：环境暗时自动亮'],
  ] },
  { name: '综合项目与上台演示', range: '第 41–48 课', lessons: [
    ['选题与拆解', '从三个题目里选一个，画功能清单'],
    ['技术选型', '判断用克隆、列表还是传感器'],
    ['搭第一版', '先跑通核心玩法，不加装饰'],
    ['联调', '把两个角色之间的消息对齐'],
    ['压力测试', '连续玩 5 次，记录崩溃点'],
    ['同伴试玩', '收集三条改进意见'],
    ['上台彩排', '讲清楚「最难的一处怎么解决」'],
    ['结课展示', '完整演示并回答提问'],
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
    <p>这一级开始，每节课都会留下一个变量、一个列表或一个克隆体；第 33 课起接入摄像头与硬件，作品从屏幕里伸到现实里。</p>
  </div>
  <div class="syllabus">
${rows}
  </div>
  <p class="syl-note">第 33 课起使用摄像头与硬件套件，教室已配，家长不需要提前购买；涉及摄像头的课会先征得家长同意，画面只在本机处理、不上传。</p>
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
console.log('course-l2 syllabus: 48 lessons inserted');
