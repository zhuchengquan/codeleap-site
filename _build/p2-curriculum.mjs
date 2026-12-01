import { shell, sec, faqItem } from "./layout.mjs";

const stats = `
<div class="n"><b>4 个</b><span>阶段，一条主线不拐弯</span></div>
<div class="n"><b>8 级</b><span>GESP 可对应的级别</span></div>
<div class="n"><b>3 类</b><span>考级 / 白名单赛事 / CSP</span></div>
<div class="n"><b>1 张</b><span>表看清"什么时候考什么"</span></div>`;

const matrix = `
<div class="table-wrap"><table class="matrix">
<thead><tr><th>阶段</th><th>适合年级</th><th>课时</th><th>核心内容</th><th>对应考级</th><th>可参加的比赛</th><th>学完能做什么</th></tr></thead>
<tbody>
<tr><th>L1 图形化启蒙</th><td>小学 1–3 年级</td><td>48 × 90 分钟</td><td>顺序、循环、条件、事件、变量；ScratchJr 过渡到 Scratch</td><td><b>GESP 一级</b>（图形化）</td><td>蓝桥杯青少组 Scratch 初级</td><td>独立做出 3 个小游戏，能讲清每块积木为什么放这里</td></tr>
<tr><th>L2 图形化 + 硬件</th><td>小学 3–5 年级</td><td>48 × 90 分钟</td><td>列表、克隆、广播、函数积木；主控板、传感器、结构件</td><td><b>GESP 二–三级</b></td><td>蓝桥 Scratch 中级、WRC 普及组</td><td>做出带传感器的互动装置，能排查接线与烧录问题</td></tr>
<tr><th>L3 Python</th><td>小学 4 年级–初一</td><td>48 × 90 分钟</td><td>语法、函数、列表与字典、文件读写、枚举与简单排序</td><td><b>GESP 四–五级</b>（Python）</td><td>蓝桥 Python 组、NOC 编程赛</td><td>写出 200 行以内的完整程序，能读懂报错并自己改</td></tr>
<tr><th>L4 C++ 算法</th><td>小学 5 年级–初二</td><td>48 × 120 分钟</td><td>C++ 语法、数组、排序、递归、栈队列、基础图论</td><td><b>GESP 六–八级</b>；CSP-J 第一轮</td><td>CSP-J/S、NOIP 普及组</td><td>独立完成 CSP-J 前两题，能写对拍与暴力验证</td></tr>
</tbody></table></div>
<div class="note"><b>这张表的用法：</b>先看"适合年级"，再看"对应考级"。如果孩子年级与阶段不匹配（比如四年级零基础），不要硬塞进 L3——先做入学测评，按测评结果定起点，而不是按年龄。</div>`;

const timeline = `
<div class="timeline">
  <div class="tl"><div class="when">三年级</div><div class="rail"><span class="dot"></span></div><div class="what"><h4>L1 起步，同年可试 GESP 一级</h4><p>一周一次课，课后每天 15 分钟。这个阶段不追求代码量，追求"敢自己动手试"。</p></div></div>
  <div class="tl"><div class="when">四年级</div><div class="rail"><span class="dot"></span></div><div class="what"><h4>L2 + 硬件，考 GESP 二–三级</h4><p>开始接触传感器与主控板。考级放在学期末，不占用正常课时，用 4 次课后加练完成。</p></div></div>
  <div class="tl"><div class="when">五年级</div><div class="rail"><span class="dot"></span></div><div class="what"><h4>L3 Python，考 GESP 四–五级</h4><p>从"拖积木"切到"敲键盘"，第一个月最难受。这时不要同时报两个班，容易两头都松。</p></div></div>
  <div class="tl"><div class="when">六年级</div><div class="rail"><span class="dot"></span></div><div class="what"><h4>L4 C++，冲 CSP-J 第一轮</h4><p>CSP-J 第一轮在秋季，需要提前 3 个月进入模考节奏，每周一套限时卷。</p></div></div>
  <div class="tl"><div class="when">初一</div><div class="rail"><span class="dot"></span></div><div class="what"><h4>CSP-J 第二轮 / 转 CSP-S</h4><p>第一轮过线才有第二轮。没过线不换赛道，先补搜索与动态规划两块短板。</p></div></div>
</div>
<div class="note"><b>这是"典型节奏"，不是标准答案。</b>有的孩子四年级就能进 L3，也有六年级才从 L1 开始且学得很好。时间轴的意义是让家长知道"下一站在哪"，不是拿来催孩子。</div>`;

const gradeRules = `
<div class="table-wrap"><table class="matrix">
<thead><tr><th>GESP 级别</th><th>大致对应能力</th><th>我们建议的备考方式</th><th>不建议的做法</th></tr></thead>
<tbody>
<tr><th>一级–二级</th><td>图形化：顺序、循环、条件、简单变量</td><td>跟着 L1/L2 正常上课，考前 4 次课做真题</td><td>为考级停掉正常课，纯刷题 3 个月</td></tr>
<tr><th>三级–四级</th><td>图形化进阶 / Python 入门语法</td><td>L2 末或 L3 中段参加，考前做 3 套限时卷</td><td>零基础直接报四级，"以考代学"</td></tr>
<tr><th>五级–六级</th><td>Python 函数、列表字典、简单算法</td><td>L3 后段，配合 OJ 每周 5 题</td><td>跳级连报两级，两套大纲一起背</td></tr>
<tr><th>七级–八级</th><td>C++ 语法、数组、排序、递归</td><td>L4 中段，先保证 CSP-J 第一轮再谈八级</td><td>把八级当"小升初筹码"，忽略实际编码能力</td></tr>
</tbody></table></div>
<div class="note"><b>关于跳级：</b>我们允许跳级，但要先通过对应级别的模考（≥ 75 分）才给报名。跳级不是省时间，是把"没学会"推迟到更贵的阶段暴露。</div>
<p style="margin-top:20px"><b>报几级，用一张模考分数表定，不靠感觉。</b>考前 6 周做一套该级别的真题，按得分对下表：</p>
<div class="table-wrap"><table class="matrix">
<thead><tr><th>真题得分</th><th>建议报的级别</th><th>接下来六周做什么</th><th>为什么这样定</th></tr></thead>
<tbody>
<tr><th>85 分以上</th><td>报高一级</td><td>直接练高一级的真题，每周一套限时</td><td>本级已经稳过，重复考一次只是买张纸</td></tr>
<tr><th>70–84 分</th><td>报本级</td><td>补错题类型，考前两周做三套限时卷</td><td>过线有余量，但离"稳"还差一点</td></tr>
<tr><th>55–69 分</th><td>本级，但推迟一场</td><td>先把失分最多的两类题练到独立做对</td><td>这个区间靠运气过线，下次会掉回来</td></tr>
<tr><th>55 分以下</th><td>暂不报名</td><td>回到课程，把对应模块重学一遍</td><td>报名费不贵，反复失败对兴趣的损耗更贵</td></tr>
</tbody></table></div>
<p>这张表用三年，最好用的一行是 <b>85 分以上</b>：很多家长明明孩子已经稳过，还是让他在本级再考一次"保险"，白花一个学期。最难执行的是 <b>55 分以下</b>——家长往往觉得"去试试也好"，但一个十岁孩子连续两次没过，第三次报名时就开始抗拒，这比晚半年考更麻烦。</p>
<p>另外提醒一句：<b>三到四级是翻车最多的一段</b>，因为正好卡在图形化转 Python。这个阶段的孩子往往图形化真题能考 90，换到 Python 卷子只有 60，原因是"读代码"和"拖积木"是两种能力。遇到这种情况，别急着报四级，先在 L3 前 12 课时把读代码练顺。</p>`;

const contestRules = `
<div class="two">
  <div class="box"><h4>CSP-J / S 的前置条件</h4><ul>
    <li><b>L4 至少 24 课时</b>：数组、排序、递归没学完，第一轮阅读程序题基本靠猜</li>
    <li><b>每周一套限时卷</b>：连续 6 周，按真实考试时间做</li>
    <li><b>会写暴力与对拍</b>：不会对拍，赛场上改一个 bug 能改 40 分钟</li>
    <li><b>第一轮过线再谈第二轮</b>：没过线不换赛道，先补短板</li>
  </ul></div>
  <div class="box"><h4>白名单赛事怎么选</h4><ul>
    <li><b>看主办方与学段</b>：优先教育部白名单内、对应孩子学段的赛项</li>
    <li><b>看赛项是否"真写代码"</b>：纯作品投票类比赛对能力提升有限</li>
    <li><b>一年最多两项</b>：备赛会挤占正常课时，多了两头都做不好</li>
    <li><b>不承诺获奖</b>：我们只承诺训练与带队，不承诺名次——承诺名次的机构，最后都在换赛道</li>
  </ul></div>
</div>`;

const mismatch = `
<div class="check">
  <div class="c"><i class="x">×</i><span><b>按年龄硬排阶段</b>：四年级零基础直接进 L3，结果整学期在补语法，作品一个没做完。正确做法是先测评。</span></div>
  <div class="c"><i class="x">×</i><span><b>只刷题不做项目</b>：考级能过，但一让独立做作品就卡住。项目是"把知识连起来"的唯一方式。</span></div>
  <div class="c"><i class="x">×</i><span><b>跳过图形化直接学 C++</b>：抽象层一次跨两级，孩子能背语法但写不出完整程序。除个别测评明显超前的孩子，我们不建议。</span></div>
  <div class="c"><i>✓</i><span><b>正确顺序</b>：先测评定起点 → 按阶段打基础 → 学期末冲一次考级 → 有余力再进竞赛。</span></div>
</div>`;

const schedule = `
<p style="margin:0 0 14px;font-size:13.5px;line-height:1.85;color:var(--muted)">同样的 48 课时，排成一周一次和排成一周两次，走完的时间差一倍，孩子的吸收效果也差一截。排课不是把课时塞进日历，是先定节奏再定日期。</p>
<div class="table-wrap"><table class="matrix">
<thead><tr><th>路径</th><th>适合谁</th><th>节奏</th><th>一个阶段走完</th><th>代价与风险</th></tr></thead>
<tbody>
<tr><th>标准周课</th><td>绝大多数孩子，尤其是 L1–L2</td><td>每周 1 次，90 分钟，固定时段</td><td>约 12 个月（含寒暑假各停 2–3 周）</td><td>假期容易断档，开学要 1–2 课时找回手感</td></tr>
<tr><th>加速周课</th><td>测评超前、目标明确（如六年级冲 CSP-J 第一轮）</td><td>每周 2 次，隔天排</td><td>约 6 个月</td><td>练习量翻倍；消化不了就是「假会」，一到独立做题就露</td></tr>
<tr><th>假期集训</th><td>补前置、考级前冲刺、转阶段过渡</td><td>寒暑假 10–15 天，每天 2 课时</td><td>补 20–30 课时</td><td>集中学集中忘，必须配学期内的巩固任务，否则三周归零</td></tr>
<tr><th>一对一补差</th><td>插班生补前置、单点卡死（如递归、指针）</td><td>每周 1 次，60–90 分钟，叠加常规班</td><td>按卡点定，通常 8–12 次</td><td>成本高；长期只上一对一，会缺同伴协作与公开表达的训练</td></tr>
</tbody></table></div>
<div class="note"><b>三条排课硬约束：</b>① L1–L2 不加课时、不加速度，这两阶段的重点是「愿意自己动手」，不是进度；② 同一孩子一周内不排两次同类型课（两次都是讲练课，第二次基本白上）；③ 每 12 课时必须有一次复盘，复盘不占正课，单独约 20 分钟。</div>
<div class="two">
  <div class="box"><h4>什么时候可以从标准切加速</h4><ul>
    <li><b>连续 8 课时</b>的基础档都在课上独立完成，不需要提示</li>
    <li>课后练习平均用时<b>低于预估的 60%</b>，且正确率在 80% 以上</li>
    <li>孩子自己提出「想快点」，而不是家长单方面想快</li>
  </ul></div>
  <div class="box"><h4>什么时候必须减速</h4><ul>
    <li>同一类题<b>连续错三次</b>，说明前置概念没建立，不是粗心</li>
    <li>课上频繁看别人屏幕、等别人先做，独立启动能力在退</li>
    <li>出现「上课能懂、回家写不出」，且持续两周以上</li>
  </ul></div>
</div>`;

const semester = `
<div class="table-wrap"><table class="matrix">
<thead><tr><th>课时段</th><th>学什么</th><th>可核对的节点</th><th>家长这时候做什么</th></tr></thead>
<tbody>
<tr><th>第 1–6 课时</th><td>环境、顺序、循环：做出第一个能动的小作品</td><td>第 1 次课堂报告（具体到当堂做出什么）；班级群建立</td><td>看一眼报告，不替孩子改代码</td></tr>
<tr><th>第 7–12 课时</th><td>条件、变量、事件：作品开始有「输赢」和「规则」</td><td>第 12 课时小测 3 题，记录「独立 / 提示后 / 未完成」</td><td>只看三个符号，不追问分数</td></tr>
<tr><th>第 13–16 课时</th><td>项目一：4 课时做完一件完整作品</td><td>作品提交，进作品集第 1 件</td><td>让孩子演示 60 秒，听他讲「哪里最难」</td></tr>
<tr><th>第 17–24 课时</th><td>加深：列表、函数、模块化（按级别不同）</td><td>第 24 课时期中测评，出六维报告；一对一面谈 15 分钟</td><td>参加面谈，把下半程目标定成一句可检验的话</td></tr>
<tr><th>第 25–32 课时</th><td>项目二 + 进阶内容（L2 起接硬件与传感器）</td><td>作品提交；器材领用登记（需带回家的签告知书）</td><td>需要带回的器材，签一张领用单</td></tr>
<tr><th>第 33–40 课时</th><td>综合应用：把前两件作品的技术合到一件里</td><td>第 36 课时发赛事 / 考级报名通知（自愿，按独立完成率筛）</td><td>决定报不报；不报不影响进度，也不影响排班</td></tr>
<tr><th>第 41–46 课时</th><td>结课项目：独立选题、自己拆步骤</td><td>作品集整理（3 件）；第 46 课时结课测评</td><td>和孩子一起挑「最满意的一件」，说明理由</td></tr>
<tr><th>第 47–48 课时</th><td>结课展示与复盘</td><td>15 分钟展示（孩子讲、家长听）；一页升阶建议（含「不建议升」的情形）</td><td>听完展示；续不续都不催，带走作品与报告</td></tr>
</tbody></table></div>
<div class="note"><b>为什么按课时排，不按日历周排：</b>一期 48 课时，每周 2 课时约 24 周，每周 1 次课则约 48 周；插班生从自己的第 1 课时起算。节点跟着课时走，请假、顺延、转班都不会把节奏打乱。测评、家长会、结课展示都不额外收费。</div>`;

const lessons = `
<div class="table-wrap"><table class="matrix">
<thead><tr><th>阶段</th><th>五个模块（课时）</th><th>三个可验证的节点</th><th>逐课表</th></tr></thead>
<tbody>
<tr><th>L1 启蒙</th><td>认识 8 · 运动 10 · 循环 12 · 广播 10 · 项目 8</td><td>第 8 课会打招呼的小人；第 30 课接水果；第 48 课结课展示</td><td><a href="course-l1.html#syllabus">48 节</a></td></tr>
<tr><th>L2 进阶</th><td>变量 10 · 列表函数 12 · 克隆 10 · 传感器 8 · 项目 8</td><td>第 10 课计分游戏；第 32 课打地鼠；第 40 课智能小夜灯</td><td><a href="course-l2.html#syllabus">48 节</a></td></tr>
<tr><th>L3 Python</th><td>语法 12 · 函数 12 · 列表字典 10 · Pygame 8 · 项目 6</td><td>第 12 课口算器；第 34 课家庭记账本；第 42 课贪吃蛇</td><td><a href="course-l3.html#syllabus">48 节</a></td></tr>
<tr><th>L4 C++</th><td>语法 STL 10 · 排序二分 8 · 递归搜索 12 · 动规 10 · 模拟赛 8</td><td>第 10 课语法小测；第 30 课搜索小测；第 48 课模拟赛复盘</td><td><a href="course-l4.html#syllabus">48 节</a></td></tr>
</tbody></table></div>
<div class="note"><b>192 节怎么用：</b>四个阶段各 48 节，不包含集训营与补课。家长不必按课次催进度，只看每个模块结束时孩子能不能独立做出那一件东西；课次允许前后微调一节，逐课表里已写明。</div>`;

const body =
  sec({
    kicker: "主矩阵",
    h2: "四个阶段，各自对应什么考级与比赛",
    intro: "这张表是全站最该被收藏的一页。左侧是课程，右侧是出口，中间是可以被验证的能力。",
    content: matrix,
  }) +
  sec({
    kicker: "逐课地图",
    h2: "192 节课，四级各 48 节",
    intro: "不只看「学什么」，也看「第几节课做出什么」。四个阶段各有一份 48 节逐课表，点进去能看到每一节的主题与当堂产出。",
    content: lessons,
  }) +
  sec({
    kicker: "一学期",
    h2: "48 课时走完，什么时候会发生什么",
    intro: "逐课表回答「每一节学什么」，这张表回答「什么时候测评、什么时候出作品、什么时候该我出面」。",
    content: semester,
  }) +
  sec({
    kicker: "典型节奏",
    h2: "从三年级到初一，一条常见的五年线",
    intro: "不是每个孩子都按这条线走，但大多数家长需要知道「下一站大概在哪」。",
    content: timeline,
  }) +
  sec({
    kicker: "考级口径",
    h2: "GESP 八级，分别对应什么能力",
    intro: "考级不是目的，是把「学会了」变成一张可验证的凭证。级别和能力对不上，证书就没意义。",
    content: gradeRules,
  }) +
  sec({
    kicker: "竞赛口径",
    h2: "CSP 与白名单赛事，什么时候进",
    intro: "竞赛是另一条曲线：它要求的是「限时、独立、一次做对」，和平时上课完全不同。",
    content: contestRules,
  }) +
  sec({
    kicker: "常见错配",
    h2: "三种最容易走弯路的安排",
    content: mismatch,
  }) +
  sec({
    kicker: "排课路径",
    h2: "四种排法，走完一个阶段的时间差一倍",
    intro: "家长问「多久能学完」，真正该问的是「一周排几次、每次之后有没有消化时间」。",
    content: schedule,
  });

const faq = [
  faqItem("可以跳过 L2 直接学 Python 吗？", "可以，但要过入学测评的「逻辑与抽象」两项。L2 的核心不是硬件，是列表、克隆、广播这些「把程序组织起来」的思路，这些在 Python 里同样要用。跳过可以，但要在 L3 前 8 课时补上。"),
  faqItem("GESP 一年考几次，什么时候报？", "一般每年 4 次（3、6、9、12 月），具体以中国电子学会当年通知为准。我们建议跟着学期末的那一次报，不追场次。"),
  faqItem("CSP-J 第一轮没过，还要不要继续学？", "继续学，但不急着换赛道。第一轮考的是阅读程序与补全代码，本质是「读代码的能力」，这恰恰是后面第二轮最需要的基本功。"),
  faqItem("证书对小升初/中考有用吗？", "看地区和学校。GESP 与 CSP 在部分学校的科技特长生招生里有参考价值，但不是硬通货。我们不会拿「包升学」做卖点，也不建议为此牺牲正常学习节奏。"),
].join("\n");

const cta = {
  title: "不确定孩子该从哪一级开始？",
  text: "先做四道题，按年级、经验、独立动手、数学进度算出建议起点；再约一次 30 分钟入学测评，把「缺哪两项」定下来。",
  btn: "四道题定起点",
  href: "stage-finder.html",
};

export const html = shell({
  file: "curriculum-map.html",
  title: "课程 × 考级 × 竞赛对照 · 码跃少儿编程",
  desc: "L1–L4 四个阶段分别对应哪些 GESP 级别、能参加哪些比赛、学完能做什么；从三年级到初一的典型节奏，以及跳级、错配与竞赛前置条件。",
  tagline: "课程 × 考级",
  eyebrow: "课程与出口",
  h1: "一张表说清楚：<br><em>几岁学什么，什么时候考什么</em>",
  lead: "家长真正想知道的不是「课程有几门」，而是「学完这个阶段，孩子能考到哪一级、能参加什么比赛、下一步往哪走」。这一页把四个阶段与出口对齐。",
  stats,
  body,
  faq,
  cta,
});
