import { shell, sec, faqItem } from "./layout.mjs";

const stats = `
<div class="n"><b>2 套</b><span>L2 基础套件 / L4 竞赛套件</span></div>
<div class="n"><b>12 项</b><span>每节课前的开箱验收</span></div>
<div class="n"><b>8 类</b><span>常用传感器与执行器</span></div>
<div class="n"><b>0 强电</b><span>全程 5V 供电，不碰 220V</span></div>`;

const kits = `
<div class="table-wrap"><table class="matrix">
<thead><tr><th>套件</th><th>包含什么</th><th>适用</th><th>使用方式</th></tr></thead>
<tbody>
<tr><th>L2 基础套件</th><td>主控板 ×1、扩展板 ×1、面包板 ×1、LED 与按键、蜂鸣器、光敏与温湿度传感器、超声波、舵机 ×1、结构件与杜邦线若干</td><td>L2 硬件模块（12 课时）</td><td>两人一套，同班轮流做主控手与记录手</td></tr>
<tr><th>L4 竞赛套件</th><td>主控板 ×1、循迹与避障模块、陀螺仪、电机驱动、锂电池组、结构底盘</td><td>L4 硬件专题与 WRC 备赛</td><td>一人一套，可申请带回家备赛（押金制）</td></tr>
<tr><th>耗材</th><td>杜邦线、热缩管、螺丝、亚克力板、胶枪胶棒</td><td>全阶段</td><td>按学期配额领用，不额外收费</td></tr>
</tbody></table></div>
<div class="note"><b>不外借的东西：</b>主控板与锂电池组不外借给非在读学员；竞赛套件带回家需家长签安全告知书并付押金，归还时按损耗清单结算。</div>`;

const checkin = `
<div class="check">
  <div class="c"><i>1</i><span>主控板电源指示灯是否正常亮起（不亮先换线，不要直接换板）</span></div>
  <div class="c"><i>2</i><span>USB 线是否松动、接口是否氧化（这是"烧录失败"最常见的原因）</span></div>
  <div class="c"><i>3</i><span>扩展板插接方向是否正确（反插一次就可能烧稳压芯片）</span></div>
  <div class="c"><i>4</i><span>传感器接线：电源、地、信号三根是否对应</span></div>
  <div class="c"><i>5</i><span>舵机是否在通电前手动转到中位（带载上电容易堵转）</span></div>
  <div class="c"><i>6</i><span>结构件螺丝是否齐全，缺件当场补齐</span></div>
  <div class="c"><i>7</i><span>锂电池电压是否在 7.4–8.4V 区间（低于 7.0V 停止使用）</span></div>
  <div class="c"><i>8</i><span>杜邦线是否有裸露铜丝，裸露的整根换掉</span></div>
  <div class="c"><i>9</i><span>桌面是否清空水杯与尖锐物</span></div>
  <div class="c"><i>10</i><span>电脑是否识别到串口（设备管理器里能看到）</span></div>
  <div class="c"><i>11</i><span>烧录软件版本是否为课堂统一版本</span></div>
  <div class="c"><i>12</i><span>收纳盒编号与座位号是否一致（丢失可追溯到人）</span></div>
</div>
<div class="note"><b>为什么每节课都做：</b>硬件课一半的时间浪费在"线松了""插反了"。把 12 项验收压进课前 10 分钟，后面的 80 分钟才能真的在写程序。</div>`;

const rules = `
<div class="steps">
  <div class="stp"><span class="k">01</span><div><h4>先断电，再接线</h4><p>任何接线动作前先拔 USB 与电池。<b>带电插拔是烧板子的第一原因</b>，比静电更常见。</p></div></div>
  <div class="stp"><span class="k">02</span><div><h4>摸一下金属再上手</h4><p>冬天穿羽绒服时静电明显，先摸桌腿或接地金属放掉静电，再拿主控板。</p></div></div>
  <div class="stp"><span class="k">03</span><div><h4>接线顺序：地 → 电源 → 信号</h4><p>固定顺序能减少接错概率。接完让同伴念一遍三根线的去向，再上电。</p></div></div>
  <div class="stp"><span class="k">04</span><div><h4>烧录失败先查三件事</h4><p>串口有没有识别、驱动有没有装、板子型号有没有选错。三件事排除完再怀疑程序。</p></div></div>
  <div class="stp"><span class="k">05</span><div><h4>下课前 5 分钟收纳</h4><p>线材按长度捆好、传感器回格、电池单独放防爆袋。收纳不合格的，下节课先做 5 分钟整理。</p></div></div>
</div>`;

const maintain = `
<div class="table-wrap"><table class="matrix">
<thead><tr><th>周期</th><th>做什么</th><th>谁负责</th><th>记录在哪</th></tr></thead>
<tbody>
<tr><th>每节课</th><td>12 项开箱验收、收纳检查</td><td>助教</td><td>课堂记录表</td></tr>
<tr><th>每周</th><td>清点套件数量、检查线材损耗</td><td>助教</td><td>器材台账</td></tr>
<tr><th>每月</th><td>电池充放电一次、校准传感器</td><td>主讲</td><td>器材台账</td></tr>
<tr><th>每学期</th><td>全套通电测试、淘汰损坏件、补充耗材</td><td>校区负责人</td><td>学期盘点表</td></tr>
</tbody></table></div>
<div class="kv" style="margin-top:18px">
  <k>正常损耗</k><v>杜邦线、螺丝、结构件属于正常损耗，<b>不向家长收费</b></v>
  <k>人为损坏</k><v>反插烧板、带电短接、丢失套件，按成本价 60% 收取，首次可免</v>
  <k>自然老化</k><v>电池鼓包、传感器漂移，机构承担更换</v>
</div>
<p style="margin-top:22px"><b>一间 6 人教室的设备账：买什么、多久换、四年各换几次</b></p>
<div class="table-wrap"><table class="matrix">
<thead><tr><th>类别</th><th>数量</th><th>单价</th><th>更换周期</th><th>四年内要换几次</th></tr></thead>
<tbody>
<tr><th>学员笔记本</th><td>8 台（含 2 台备用）</td><td>4,800 元</td><td>4 年</td><td>0 次，第 5 年整批换</td></tr>
<tr><th>主控板</th><td>12 块</td><td>168 元</td><td>2 年</td><td>1 次（第 3 年，2,016 元）</td></tr>
<tr><th>传感器与执行器</th><td>6 套 × 6 件</td><td>420 元/套</td><td>3 年</td><td>1 次（第 4 年）</td></tr>
<tr><th>锂电池组</th><td>12 组</td><td>95 元</td><td>2 年</td><td>1 次（第 3 年）</td></tr>
<tr><th>杜邦线与结构件</th><td>按学期补</td><td>约 200 元/学期</td><td>消耗品</td><td>8 次</td></tr>
<tr><th>投影与白板</th><td>1 套</td><td>6,800 元</td><td>6 年</td><td>0 次</td></tr>
</tbody></table></div>
<div class="note"><b>这张表和学费的关系：</b>设备成本是摊在四年里算的，不是一次收「器材费」。所以报名时说的「器材含在学费里」，指的就是上表所有耗材与到期更换；唯一例外是带回家备赛的竞赛套件，那部分收押金、按损耗结算。也正因为按四年摊，中途退费时只退未消耗课时，不会把已折旧的设备再折一次价。</div>`;

const safety = `
<div class="check">
  <div class="c"><i>✓</i><span><b>全程 5V / 7.4V 低压</b>：不接市电、不做 220V 强电实验，任何"家电改装"类项目一律不做。</span></div>
  <div class="c"><i>✓</i><span><b>锂电池单独管理</b>：防爆袋存放、不过充、鼓包立即停用并隔离。</span></div>
  <div class="c"><i>✓</i><span><b>工具限定</b>：只用钝头螺丝刀、斜口钳；不提供电烙铁（除 L4 竞赛班，需老师在场）。</span></div>
  <div class="c"><i>✓</i><span><b>两人一组互相检查</b>：上电前必须同伴复核，减少一个人闷头接错的可能。</span></div>
  <div class="c"><i class="x">×</i><span><b>禁止</b>：自带充电宝给主控板供电、拆解电池、把传感器插到非指定接口。</span></div>
</div>`;

const build = `
<div class="table-wrap"><table class="matrix">
<thead><tr><th>时间</th><th>做什么</th><th>孩子要自己决定的事</th></tr></thead>
<tbody>
<tr><th>0–5 分</th><td>12 项验收，取出光敏传感器与 LED</td><td>先自己看哪一根线可疑，而不是先问老师</td></tr>
<tr><th>5–15 分</th><td>接线：光敏 → A0，LED → D3，共地</td><td>三根线各自去哪，要能对着同伴念出来</td></tr>
<tr><th>15–25 分</th><td>打开串口，遮住传感器看数字怎么变</td><td>「暗」大概是多少，自己记下一个数</td></tr>
<tr><th>25–35 分</th><td>写判断：低于阈值点亮，高于阈值熄灭</td><td>阈值定多少，为什么定这个数</td></tr>
<tr><th>35–40 分</th><td>验收：遮三次、松三次，灯必须跟着变</td><td>不亮时先念一遍自己的判断条件</td></tr>
</tbody></table></div>
<div class="table-wrap" style="margin-top:16px"><table class="matrix">
<thead><tr><th>元件</th><th>接哪里</th><th>三根线怎么走</th><th>接错的典型后果</th></tr></thead>
<tbody>
<tr><th>光敏传感器</th><td>模拟口 A0</td><td>VCC → 5V，GND → GND，AO → A0</td><td>接到 DO 只返回 0 或 1，读数不连续，做不出「渐变」</td></tr>
<tr><th>LED</th><td>数字口 D3</td><td>长脚（正极）→ D3，短脚 → GND，中间串 220Ω</td><td>不串电阻，灯当场烧掉，还可能带走一个引脚</td></tr>
<tr><th>共地</th><td>扩展板 GND</td><td>传感器与 LED 的 GND 必须回到同一块板</td><td>不共地时读数乱跳、灯一闪一闪</td></tr>
</tbody></table></div>
<div class="two" style="margin-top:16px">
  <div class="box"><h4>程序只有四句话</h4><ul>
    <li><b>读</b>：把 A0 的读数存进一个变量</li>
    <li><b>比</b>：拿这个变量和阈值比大小</li>
    <li><b>做</b>：小于就点亮，大于就熄灭</li>
    <li><b>等</b>：加 200 毫秒延时，不然灯会抖</li>
  </ul></div>
  <div class="box"><h4>验收五条，缺一条不算过</h4><ul>
    <li>遮住传感器，<b>2 秒内</b>灯亮</li>
    <li>松开手，<b>2 秒内</b>灯灭</li>
    <li>连续遮放三次，<b>三次都对</b></li>
    <li>能说出自己定的阈值是<b>多少、为什么</b></li>
    <li>能指出哪一根线是信号线、哪一根是地线</li>
  </ul></div>
</div>
<div class="note"><b>为什么阈值让孩子自己定：</b>教室的灯光和家里的不一样，照抄老师的数，回家就不灵。孩子只有自己试过「定 300 太灵敏、定 600 又不亮」，才知道阈值是一个要现场调的参数，而不是一个标准答案。灯亮之后还可以加三件事：用 PWM 做渐亮、加蜂鸣器在完全黑暗时提醒、用亚克力板做个外壳。</div>`;

const faults = `
<div class="table-wrap"><table class="matrix">
<thead><tr><th>现象</th><th>先查这三处</th><th>大多是什么</th><th>谁来处理</th></tr></thead>
<tbody>
<tr><th>串口里一个数字都没有</th><td>USB 是不是数据线 · 串口选没选对 · 波特率是否 9600</td><td>拿了根只能充电的线</td><td>孩子自己换线，换完还不行找助教</td></tr>
<tr><th>读数一直是 0</th><td>接的是 AO 还是 DO · 传感器有没有插反 · 5V 有没有电</td><td>接错口，或插反了</td><td>断电重接，同伴复核</td></tr>
<tr><th>读数一直是 1023</th><td>传感器是不是被东西挡住 · 线有没有松 · 分压电阻在不在</td><td>线松了，接触不良</td><td>助教换线</td></tr>
<tr><th>灯完全不亮</th><td>LED 长短脚 · 有没有串电阻 · 是不是 D3</td><td>长短脚接反</td><td>孩子自己调换，30 秒能好</td></tr>
<tr><th>灯常亮，怎么遮都不灭</th><td>判断条件里是不是写成了赋值 · 阈值是不是定太高 · 有没有写 else</td><td>把「等于」写成了「赋值」</td><td>主讲带着读一遍那两行</td></tr>
<tr><th>灯一闪一闪</th><td>有没有加延时 · 阈值是不是正好卡在环境读数上</td><td>阈值和环境值差得太近</td><td>孩子自己把阈值拉开 50</td></tr>
<tr><th>烧录一直失败</th><td>串口是不是被别的软件占用 · 板子型号 · 驱动</td><td>串口监视器没关</td><td>关掉监视器重烧，仍失败找助教</td></tr>
<tr><th>一上电就发烫、有焦味</th><td><b>立刻断电，不要再去摸</b> · 不要再上电试</td><td>多半是 VCC 与 GND 短接</td><td>交主讲检查，这属于要登记的情况</td></tr>
</tbody></table></div>
<div class="note"><b>这张表的用法：</b>先让孩子自己查前两列，查完仍不通再举手。硬件课最值钱的能力不是接线快，而是「知道先查哪里」——这套顺序和调试代码完全一样：先看最外层（电源、线、口），再看里面的逻辑。</div>`;

const sheet = `
<div class="table-wrap"><table class="matrix">
<thead><tr><th>器材</th><th>编号</th><th>领用方式</th><th>押金</th><th>赔付基准价</th><th>这次验收状态</th></tr></thead>
<tbody>
<tr><th>主控板 UNO</th><td>A-27</td><td>课堂领用</td><td>0 元</td><td>168 元</td><td>正常，引脚无变形</td></tr>
<tr><th>扩展板</th><td>B-14</td><td>课堂领用</td><td>0 元</td><td>68 元</td><td>正常</td></tr>
<tr><th>传感器盒（光敏 / 超声波 / 温湿 / 按钮）</th><td>S-09</td><td>课堂领用</td><td>0 元</td><td>整套 240 元（单件 60 / 80 / 70 / 30）</td><td>四件齐全</td></tr>
<tr><th>竞赛套件（主板 + 4 传感器 + 收纳箱）</th><td>C-06</td><td>申请带回家</td><td><b>600 元，可退</b></td><td>整套 780 元</td><td>外壳有划痕，功能正常</td></tr>
<tr><th>耗材包（LED×10、电阻×20、杜邦线×20）</th><td>—</td><td>随课发放</td><td>0 元</td><td>30 元</td><td>用掉 6 根线，不计数</td></tr>
<tr><th>工具（钝头螺丝刀、斜口钳）</th><td>T-03</td><td>课堂领用</td><td>0 元</td><td>25 元</td><td>正常</td></tr>
</tbody></table></div>
<div class="note"><b>一张填完的单子：</b>2026 年 3 月 7 日领用，6 月 20 日归还；验收人助教，孩子在场逐件点数。结论：<b>押金 600 元原路退回，扣 0 元</b>；外壳划痕属正常使用，不扣。竞赛套件只在备赛期带回家，学期末统一收回，下学期要用再领。</div>
<div class="check">
  <div class="c"><i>✓</i><span><b>押金只对带回家的套件收</b>：开收据、写编号，归还当场验机，7 个工作日内原路退，不拖到下学期。</span></div>
  <div class="c"><i>✓</i><span><b>第一次烧板免</b>：反插、带电短接第一次不收费；同一孩子 30 天内第二次，才按成本价 60% 收，且提前告知家长再执行。</span></div>
  <div class="c"><i>✓</i><span><b>耗材不赔</b>：LED、电阻、杜邦线属耗材，用坏、剪短、丢失都不收费，学期末按包补。</span></div>
</div>
<div class="note"><b>为什么把单价也印在领用单上：</b>不写单价，赔偿就变成「老师说多少就是多少」。写清楚之后，孩子自己也会算：一块板 168 元，接错一次线可能就没了，上电前检查的动力比讲十遍安全规范都强。示例编号与价格为演示口径。</div>`;

const body =
  sec({
    kicker: "器材",
    h2: "两套器材，各自解决什么问题",
    intro: "硬件课的价值不在「零件多」，而在孩子能不能把「传感器读数」变成「程序里的一个条件」。",
    content: kits,
  }) +
  sec({
    kicker: "开箱验收",
    h2: "课前 10 分钟，固定 12 项",
    intro: "这 12 项不是给老师看的，是让孩子自己养成「上电前先检查」的习惯。",
    content: checkin,
  }) +
  sec({
    kicker: "一课实录",
    h2: "40 分钟，让一盏灯自己亮",
    intro: "L2 硬件模块的收尾课，做的是智能小夜灯。不是照着老师接一遍，而是自己判断「什么时候该亮」。",
    content: build,
  }) +
  sec({
    kicker: "排障",
    h2: "接不通的时候，按这张表查",
    intro: "硬件课最怕的不是出错，是出错就举手。这八种情况覆盖了课堂上九成的故障。",
    content: faults,
  }) +
  sec({
    kicker: "使用规范",
    h2: "五条动作规范，比讲十遍原理有用",
    content: rules,
  }) +
  sec({
    kicker: "维护与损耗",
    h2: "坏了怎么算，提前说清楚",
    intro: "器材损耗是最容易产生纠纷的地方。我们把周期、责任、赔付口径写在报名前。",
    content: maintain,
  }) +
  sec({
    kicker: "领用单",
    h2: "一张器材单，领什么、押多少、坏了怎么算",
    intro: "损耗规则讲得再清楚，家长真正签字的是这张单。编号、押金、单价、验收状态，四项缺一不可。",
    content: sheet,
  }) +
  sec({
    kicker: "安全边界",
    h2: "我们做什么，明确不做什么",
    content: safety,
  });

const faq = [
  faqItem("需要家长自己买器材吗？", "不需要。L2 硬件模块与 L4 竞赛套件都由校区提供，耗材含在学费里。只有竞赛套件带回家备赛需付押金。"),
  faqItem("孩子把板子烧了要赔吗？", "看原因。反插、带电短接这类人为损坏按成本价 60% 收取，第一次免；正常老化与元件失效由机构承担。"),
  faqItem("硬件课会不会耽误写代码？", "L2 的硬件模块只有 12 课时，占比四分之一。它的作用是让孩子看到「程序能控制真实世界」，反而提升后面的编程兴趣。"),
  faqItem("女生学硬件会不会不适应？", "课堂上男女混班，两人一组轮换角色。按我们近三年的数据，女生在「接线规范」和「记录」两项上的完成度普遍更高。"),
].join("\n");

const cta = {
  title: "硬件课适不适合，来上一节就知道",
  text: "试听课可以选硬件主题：孩子会接线、烧录、让一个传感器真正动起来。能不能坐得住、敢不敢动手，一节课就看出来了。",
  btn: "预约硬件试听",
};

export const html = shell({
  file: "hardware.html",
  title: "教具与硬件 · 码跃少儿编程",
  desc: "L2 与 L4 两套器材清单、课前 12 项开箱验收、五条使用规范、维护周期与损耗赔付口径，以及明确不做的强电与拆解边界。",
  tagline: "教具与硬件",
  eyebrow: "教具与硬件",
  h1: "硬件课不是拼装课，<br>是让程序<em>真的动起来</em>",
  lead: "家长担心两件事：器材要不要自己买、孩子会不会弄坏。这一页把清单、验收、规范、赔付口径全部摊开写。",
  stats,
  body,
  faq,
  cta,
});
