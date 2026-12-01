/* CodeLeap 代码高亮：零依赖、离线可用。用法：
   <pre class="code" data-lang="py" data-bad="4,8">...源码...</pre>
   data-lang: py | cpp | text；data-bad: 需要标红的行号（逗号分隔）；data-title: 面板标题 */
(function () {
  var CSS = ''
    + '.code{margin:14px 0;border-radius:12px;overflow:hidden;border:1px solid rgba(15,23,42,.55);background:#0e1726;box-shadow:0 10px 26px rgba(15,30,60,.16);font-family:var(--font-mono,"JetBrains Mono",monospace)}'
    + '.code .code-hd{display:flex;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.04);border-bottom:1px solid rgba(255,255,255,.07)}'
    + '.code .code-hd i{width:9px;height:9px;border-radius:50%;background:#f0663a;display:inline-block;opacity:.85}'
    + '.code .code-hd i:nth-child(2){background:#e5b93c}.code .code-hd i:nth-child(3){background:#37b26c}'
    + '.code .code-hd span{margin-left:6px;font-size:11.5px;letter-spacing:.04em;color:#8fa3bf}'
    + '.code .code-bd{padding:10px 0;overflow:auto;font-size:13.2px;line-height:1.95}'
    + '.code .cl{display:flex;min-height:1.95em;white-space:pre}'
    + '.code .cl.is-bad{background:rgba(240,102,58,.14);box-shadow:inset 3px 0 0 #f0663a}'
    + '.code .ln{flex:0 0 42px;text-align:right;padding-right:12px;color:#4d6382;user-select:none;font-size:11.5px}'
    + '.code .ct{color:#dbe6f5;white-space:pre;padding-right:16px}'
    + '.code .k{color:#ff8a4c;font-weight:600}.code .s{color:#7ee787}.code .c{color:#7d93ad;font-style:italic}'
    + '.code .n{color:#ffd166}.code .f{color:#79c0ff}.code .o{color:#d2a8ff}.code .b{color:#56d4dd;font-weight:600}'
    + '.code .is-bad .ct{color:#ffd9cb}'
    + '.code.is-q{margin:10px 0;border-radius:10px;box-shadow:none}.code.is-q .code-bd{padding:6px 0;font-size:12.8px;line-height:1.8}.code.is-q .ln{flex-basis:30px;font-size:10.5px;color:#42566f}'
    + '[data-theme="dark"] .code{border-color:rgba(255,255,255,.10);box-shadow:0 14px 34px rgba(0,0,0,.42)}'
    + '@media(max-width:520px){.code .code-bd{font-size:11.8px}.code .ln{flex-basis:32px;padding-right:8px}}';

  var KW = {
    py: ('False None True and as assert async await break class continue def del elif else except finally for from ' +
      'global if import in is lambda nonlocal not or pass raise return try while with yield print input range len int str float list dict set tuple ' +
      'sum max min abs sorted enumerate zip open type isinstance round').split(' '),
    cpp: ('alignas auto bool break case catch char class const constexpr continue cout cin default delete do double else enum explicit ' +
      'extern false float for friend if include inline int long namespace new nullptr operator private protected public return short ' +
      'signed sizeof static struct switch template this throw true try typedef typename union unsigned using virtual void volatile while ' +
      'string vector sort swap memset printf scanf max min endl').split(' ')
  };
  var BUILTIN = { py: ['print', 'input', 'range', 'len', 'int', 'str', 'float', 'list', 'dict', 'set', 'tuple', 'sum', 'max', 'min', 'abs', 'sorted', 'enumerate', 'zip', 'open', 'type', 'isinstance', 'round'], cpp: [] };
  var OPS = '+-*/%=<>!&|^~?:.';

  function esc(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function tokenize(line, lang) {
    var out = '', i = 0, n = line.length;
    var commentMark = lang === 'cpp' ? '//' : '#';
    while (i < n) {
      var ch = line[i], two = line.substr(i, 2);
      if (two === commentMark || (lang !== 'cpp' && ch === '#')) {
        out += '<span class="c">' + esc(line.slice(i)) + '</span>';
        return out;
      }
      if (ch === '"' || ch === "'") {
        var q = ch, j = i + 1;
        while (j < n) {
          if (line[j] === '\\') { j += 2; continue; }
          if (line[j] === q) { j++; break; }
          j++;
        }
        out += '<span class="s">' + esc(line.slice(i, j)) + '</span>';
        i = j; continue;
      }
      if (/[0-9]/.test(ch)) {
        var m = /^(0x[0-9a-fA-F]+|\d+(\.\d+)?)/.exec(line.slice(i));
        if (m) { out += '<span class="n">' + esc(m[0]) + '</span>'; i += m[0].length; continue; }
      }
      if (/[A-Za-z_]/.test(ch)) {
        var w = /^[A-Za-z_]\w*/.exec(line.slice(i))[0];
        var rest = line.slice(i + w.length);
        var isCall = /^\s*\(/.test(rest);
        var cls = '';
        if (KW[lang].indexOf(w) >= 0) cls = lang === 'py' && BUILTIN.py.indexOf(w) >= 0 && isCall ? 'b' : 'k';
        else if (isCall) cls = 'f';
        out += cls ? '<span class="' + cls + '">' + esc(w) + '</span>' : esc(w);
        i += w.length; continue;
      }
      if (OPS.indexOf(ch) >= 0) {
        out += '<span class="o">' + esc(ch) + '</span>'; i++; continue;
      }
      out += esc(ch); i++;
    }
    return out;
  }

  function render(pre) {
    var compact = pre.className.indexOf('qcode') >= 0;
    var lang = (pre.getAttribute('data-lang') || (compact ? 'py' : 'text')).toLowerCase();
    if (lang === 'python') lang = 'py';
    if (lang === 'c++' || lang === 'c') lang = 'cpp';
    var raw = pre.textContent.replace(/\t/g, '    ').replace(/\r/g, '');
    var lines = raw.replace(/^\n+|\n+$/g, '').split('\n');
    var bad = (pre.getAttribute('data-bad') || '').split(',').map(function (x) { return parseInt(x, 10); });
    var title = compact ? '' : (pre.getAttribute('data-title') || (lang === 'py' ? 'Python 3' : lang === 'cpp' ? 'C++17' : ''));
    var body = '';
    for (var i = 0; i < lines.length; i++) {
      var no = i + 1;
      var isBad = bad.indexOf(no) >= 0;
      body += '<div class="cl' + (isBad ? ' is-bad' : '') + '"><span class="ln">' + no + '</span><span class="ct">'
        + (lang === 'text' ? esc(lines[i]) : tokenize(lines[i], lang)) + '</span></div>';
    }
    var hd = compact ? '' : '<div class="code-hd"><i></i><i></i><i></i><span>' + esc(title) + '</span></div>';
    var box = document.createElement('div');
    box.className = compact ? 'code is-q' : 'code';
    box.innerHTML = hd + '<div class="code-bd">' + body + '</div>';
    pre.parentNode.replaceChild(box, pre);
  }

  function init() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    var list = document.querySelectorAll('pre.code,pre.qcode');
    for (var i = 0; i < list.length; i++) render(list[i]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
