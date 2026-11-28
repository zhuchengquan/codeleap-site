import fs from 'node:fs';

const page = 'course-l1.html';
const mods = [
  { name: '认识 Scratch 与角色', range: '第 1–8 课', lessons: [
    ['什么是程序', '把「刷牙」拆成 6 个步骤，用卡片排出来'],
    ['顺序', '把卡片换个位置，观察结果怎么变'],
    ['循环', '找出教室里重复 10 次以上的动作，用一张卡代替'],
    ['条件', '用「如果下雨，就带伞」做三张判断卡'],
    ['认识舞台与角色', '第一次打开 Scratch，认出舞台、角色区和积木区，保存文件'],
    ['造型与外观', '给角色换造型、改大小和颜色，做出两个表情'],
    ['坐标与移动', '用「移动」把角色从舞台左边移到右边'],
    ['模块小作品', '做出会打招呼、会走两步的小人'],
  ] },
  { name: '运动、坐标与造型', range: '第 9–18 课', lessons: [
    ['键盘控制', '四个方向键控制角色，松开即停'],
    ['边缘与碰撞', '碰到边缘反弹，不再走出舞台'],
    ['造型动画', '连续切换造型，让走路有抬腿动作'],
    ['随机位置', '用随机数让角色每次出现在不同位置'],
    ['跟随鼠标', '角色朝鼠标方向移动，做一个小跟班'],
    ['图层与遮挡', '调整前后层，让角色从树后穿过'],
    ['背景切换', '切换白天与夜晚两张背景'],
    ['坐标练习', '把角色准确放到舞台四个角'],
    ['颜色侦测', '用颜色判断是否碰到墙，碰到就退回'],
    ['模块小作品', '方向键走迷宫第一版，能走到终点'],
  ] },
  { name: '循环与条件判断', range: '第 19–30 课', lessons: [
    ['重复执行', '用「重复 10 次」替掉十块相同积木'],
    ['画正方形', '重复 4 次「移动 + 右转」，画出正方形'],
    ['画多边形', '改次数和角度，画出三角形与六边形'],
    ['嵌套循环', '外层管行、内层管列，画出格子'],
    ['如果……那么', '碰到苹果才加分，没碰到不执行'],
    ['如果……否则', '分开「过关」和「再来一次」两条路'],
    ['条件组合', '两个条件同时满足才开门'],
    ['颜色判断', '走到黑色区域就退回起点'],
    ['计分与计时', '用两个变量记录分数和剩余时间'],
    ['关卡一：接水果', '篮子跟随鼠标，接到水果加分'],
    ['关卡二：躲障碍', '碰到障碍扣一条命，三条命用完结束'],
    ['模块小作品', '两个关卡合成一个可玩的小游戏'],
  ] },
  { name: '广播与多角色互动', range: '第 31–40 课', lessons: [
    ['广播消息', '一个角色发出「开始」，另一个接收后行动'],
    ['多角色对话', '两个角色你一句我一句，按顺序出现'],
    ['场景分幕', '用广播切换三幕故事'],
    ['同步动作', '多个角色在同一时刻做同一个动作'],
    ['角色排队', '点一次，角色依次出场'],
    ['故事三件事', '定角色、地点、冲突'],
    ['故事中段', '加入一个需要解决的问题'],
    ['故事结尾', '用广播收尾，回到开始画面'],
    ['配音与字幕', '给每个角色配台词和字幕'],
    ['模块小作品', '三幕小剧场，能完整演一遍'],
  ] },
  { name: '综合项目与上台演示', range: '第 41–48 课', lessons: [
    ['选题与拆解', '从三个题目里选一个，列出五件要做的事'],
    ['画流程图', '用纸笔画出开始、步骤、判断、结束'],
    ['搭第一版', '先让核心动作跑起来，不管细节'],
    ['调试与修 bug', '用「念步骤」找到第一个错误'],
    ['加音效与说明', '加音效、标题和玩法说明'],
    ['同伴试玩', '请两位同学试玩，记下他们卡住的地方'],
    ['上台彩排', '按「做了什么、哪里最难、怎么解决」讲一遍'],
    ['结课展示', '面向家长完整演示，回答三个提问'],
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
    <p>前四课不碰电脑，先用卡片和身体把顺序、循环、条件玩明白；从第五课起，每节课都有一个能当场演示的小东西。</p>
  </div>
  <div class="syllabus">
${rows}
  </div>
  <p class="syl-note">课次顺序固定，允许按班级进度前后微调一节；调整会提前一周在家长群说明。前四课的材料是纸卡与身体游戏，不需要带电脑。</p>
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
console.log('course-l1 syllabus: 48 lessons inserted');
