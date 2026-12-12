/* ===== 408 冲刺 · 应用逻辑 ===== */
(function () {
  "use strict";

  const SUBJECTS = [
    {
      id: "ds", name: "数据结构", short: "数", color: "#5eead4", score: 45,
      split: "选择题约 20 分 + 综合题约 25 分", target: 36,
      chapters: ["绪论", "线性表", "栈、队列和数组", "串", "树与二叉树", "图", "查找", "排序"],
      intro: "408 里最容易拿满的科目。算法题按步骤写就有分，选择题靠结论和手算速度。"
    },
    {
      id: "co", name: "计算机组成原理", short: "组", color: "#fbbf24", score: 45,
      split: "选择题约 20 分 + 综合题约 25 分", target: 36,
      chapters: ["计算机系统概述", "数据的表示和运算", "存储系统", "指令系统", "中央处理器", "总线", "输入/输出系统"],
      intro: "计算量最大、最容易失分的科目。Cache、浮点、流水线、DMA 是必拿的计算题。"
    },
    {
      id: "os", name: "操作系统", short: "操", color: "#c084fc", score: 35,
      split: "选择题约 18 分 + 综合题约 17 分", target: 28,
      chapters: ["操作系统概述", "进程与线程", "内存管理", "文件管理", "输入/输出管理"],
      intro: "模型清晰、套路固定。PV 操作、银行家算法、页面置换、地址转换四类题必须形成肌肉记忆。"
    },
    {
      id: "net", name: "计算机网络", short: "网", color: "#60a5fa", score: 25,
      split: "选择题约 16 分 + 综合题约 9 分", target: 20,
      chapters: ["计算机网络体系结构", "物理层", "数据链路层", "网络层", "传输层", "应用层"],
      intro: "分数最少但性价比最高。子网划分、CRC、TCP 拥塞控制几乎年年考，背完就能拿分。"
    }
  ];

  const DATA = {
    ds: (window.DATA_DS || { points: [] }).points,
    co: (window.DATA_CO || { points: [] }).points,
    os: (window.DATA_OS || { points: [] }).points,
    net: (window.DATA_NET || { points: [] }).points
  };
  const EXTRA = window.EXTRA || {};
  function moreFiles() {
    return [window.DRILL_MORE_DS, window.DRILL_MORE_CO, window.DRILL_MORE_OS, window.DRILL_MORE_NET].filter(Boolean);
  }
  function getAllDrills() {
    const extra = window.EXTRA || {};
    return [].concat(extra.drills || [], ...moreFiles().map((f) => f.drills || []));
  }
  function getAllComp() {
    const extra = window.EXTRA || {};
    return [].concat(extra.comprehensive || [], ...moreFiles().map((f) => f.comprehensive || []));
  }
  const ALL_POINTS = SUBJECTS.reduce((acc, s) => acc.concat(DATA[s.id] || []), []);

  const subjectOf = (id) => SUBJECTS.find((s) => s.id === id) || SUBJECTS[0];
  const pointOf = (id) => ALL_POINTS.find((p) => p.id === id);

  const PROGRESS_KEY = "cs408.progress.v1";
  const DRILL_KEY = "cs408.drill.v1";
  let progress = load(PROGRESS_KEY, {});
  let drillAnswers = load(DRILL_KEY, {});

  const state = {
    view: "home",
    subject: "ds",
    chapter: null,
    sheet: "all",
    drill: "all",
    drillMode: "choice",
    compOpen: {},
    point: null
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 忽略隐私模式限制 */ }
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function nl(str) {
    return esc(str).replace(/\n/g, "<br>");
  }
  function hl(text, q) {
    const raw = String(text == null ? "" : text);
    if (!q) return esc(raw);
    const i = raw.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return esc(raw);
    return esc(raw.slice(0, i)) + "<mark>" + esc(raw.slice(i, i + q.length)) + "</mark>" + esc(raw.slice(i + q.length));
  }

  function isMastered(id) { return !!progress[id]; }
  function masteredCount(list) {
    return (list || ALL_POINTS).filter((p) => isMastered(p.id)).length;
  }

  /* ---------- 侧边导航 ---------- */
  function renderSidebar() {
    const nav = $("#sideNav");
    let html = '<div class="nav-group"><div class="nav-label">总览</div>';
    html += '<button class="nav-item ' + (state.view === "home" ? "active" : "") + '" data-view="home">考点总览<span class="nav-count">' + ALL_POINTS.length + "</span></button>";
    html += '<button class="nav-item ' + (state.view === "plan" ? "active" : "") + '" data-view="plan">120 分路线</button>';
    html += "</div>";

    html += '<div class="nav-group"><div class="nav-label">四大科目</div>';
    SUBJECTS.forEach((s) => {
      const list = DATA[s.id] || [];
      const active = state.view === "subject" && state.subject === s.id;
      html += '<button class="nav-item ' + (active ? "active" : "") + '" data-subject="' + s.id + '" style="--c:' + s.color + '">'
        + '<span class="nav-badge">' + s.short + "</span>" + s.name
        + '<span class="nav-count">' + masteredCount(list) + "/" + list.length + "</span></button>";
      if (active) {
        html += '<div class="nav-chapters open">';
        s.chapters.forEach((ch) => {
          if (!list.some((p) => p.chapter === ch)) return;
          html += '<button class="nav-chapter" data-goto="' + s.id + '" data-chapter="' + esc(ch) + '">' + esc(ch) + "</button>";
        });
        html += "</div>";
      }
    });
    html += "</div>";

    html += '<div class="nav-group"><div class="nav-label">工具</div>';
    html += '<button class="nav-item ' + (state.view === "sheet" ? "active" : "") + '" data-view="sheet">速查表</button>';
    html += '<button class="nav-item ' + (state.view === "drill" ? "active" : "") + '" data-view="drill">真题演练</button>';
    html += "</div>";
    nav.innerHTML = html;
  }

  /* ---------- 进度条 ---------- */
  function updateProgressUI() {
    const total = ALL_POINTS.length || 1;
    const done = masteredCount(ALL_POINTS);
    const pct = Math.round((done / total) * 100);
    const fill = $("#tpFill");
    if (fill) fill.style.width = pct + "%";
    const txt = $("#tpText");
    if (txt) txt.textContent = done + " / " + ALL_POINTS.length;
    const sf = $("#subjProgFill");
    if (sf && state.view === "subject") {
      const list = DATA[state.subject] || [];
      const p = list.length ? Math.round((masteredCount(list) / list.length) * 100) : 0;
      sf.style.width = p + "%";
      const st = $("#subjProgText");
      if (st) st.textContent = masteredCount(list) + " / " + list.length + " 已掌握";
    }
    $$(".p-card[data-point]").forEach((el) => {
      el.classList.toggle("is-mastered", isMastered(el.getAttribute("data-point")));
    });
  }

  /* ---------- 卡片 ---------- */
  function starsHtml(n) {
    let out = '<span class="stars" title="考频 ' + n + '/5">';
    for (let i = 0; i < 5; i++) out += '<i class="' + (i < n ? "on" : "") + '"></i>';
    return out + "</span>";
  }

  function cardHtml(p, i) {
    const s = subjectOf(p.subject);
    return '<button class="p-card" data-point="' + p.id + '" style="--c:' + s.color + ';--glow:' + s.color + '55;--i:' + (i % 12) + '">'
      + '<span class="p-top"><span class="p-chapter">' + esc(p.chapter) + "</span>" + starsHtml(p.stars) + "</span>"
      + "<h3>" + esc(p.title) + "</h3>"
      + "<p>" + esc(p.essence) + "</p>"
      + '<span class="p-tags"><span class="pill hot">' + esc(p.freq) + '</span><span class="pill">' + esc(p.form) + "</span></span>"
      + '<span class="p-mastered">已掌握</span>'
      + "</button>";
  }

  /* ---------- 首页 ---------- */
  function renderHome() {
    const highFreq = ALL_POINTS.filter((p) => p.stars >= 5);
    const hotCards = SUBJECTS.reduce((acc, s) => {
      const picks = (DATA[s.id] || []).filter((p) => p.stars >= 5).slice(0, 2);
      return acc.concat(picks);
    }, []);
    const chapterCount = SUBJECTS.reduce((n, s) => n + s.chapters.length, 0);
    const strategy = EXTRA.strategy || [];

    let html = '<section class="hero">'
      + '<div class="hero-eyebrow"><i></i>2027 考研 · 计算机学科专业基础</div>'
      + "<h1>用 120 分的路线，<br>把 408 拆成能背、能套、能算的考点</h1>"
      + '<p class="hero-sub">四大科目 · ' + ALL_POINTS.length + ' 个考点。每个考点只做四件事：<b>讲透原理</b> → <b>背结论</b> → <b>套模板</b> → <b>避开易错点</b>。目标不是学完，而是在考场上稳定拿到 <b>120 / 150</b>。</p>'
      + '<div class="hero-actions">'
      + '<button class="btn btn-primary" data-subject="ds">从数据结构开始</button>'
      + '<button class="btn" data-view="plan">查看 120 分路线</button>'
      + '<button class="btn" data-view="drill">直接刷真题</button>'
      + "</div>"
      + '<div class="hero-stats">'
      + '<div class="stat-card"><div class="stat-num">' + ALL_POINTS.length + '</div><div class="stat-label">核心考点</div></div>'
      + '<div class="stat-card" style="--c:#fbbf24"><div class="stat-num">' + highFreq.length + '</div><div class="stat-label">五星高频</div></div>'
      + '<div class="stat-card" style="--c:#c084fc"><div class="stat-num">' + chapterCount + '</div><div class="stat-label">章节覆盖</div></div>'
      + '<div class="stat-card" style="--c:#60a5fa"><div class="stat-num">' + masteredCount(ALL_POINTS) + '</div><div class="stat-label">已掌握</div></div>'
      + "</div></section>";

    html += '<section class="section"><div class="sec-head"><div><h2 class="sec-title">分数结构 · 120 分怎么来</h2>'
      + '<div class="sec-desc">按「每科只丢 9 分以内」分配目标，比追求满分更稳。分值以当年真题为准。</div></div>'
      + '<button class="btn" data-view="sheet">打开速查表</button></div><div class="score-grid">';
    SUBJECTS.forEach((s) => {
      const list = DATA[s.id] || [];
      const pct = list.length ? Math.round((masteredCount(list) / list.length) * 100) : 0;
      html += '<div class="score-card" style="--c:' + s.color + '">'
        + "<h4>" + s.name + "</h4>"
        + '<div class="big">' + s.score + '<span style="font-size:13px;color:var(--muted)"> / 150 分</span></div>'
        + "<p>" + esc(s.split) + " · 目标 <b style=\"color:" + s.color + "\">" + s.target + " 分</b></p>"
        + '<div class="mini-bar"><i style="width:' + pct + '%"></i></div>'
        + '<p style="margin-top:6px">已掌握 ' + masteredCount(list) + " / " + list.length + " 个考点</p>"
        + "</div>";
    });
    html += "</div></section>";

    html += '<section class="section"><div class="sec-head"><div><h2 class="sec-title">五星考点 · 优先攻下</h2>'
      + '<div class="sec-desc">这些是近十年反复出现、且能直接决定是否上 120 的考点，先啃它们。</div></div></div>'
      + '<div class="card-grid">' + hotCards.map(cardHtml).join("") + "</div></section>";

    html += '<section class="section"><div class="sec-head"><div><h2 class="sec-title">正确用法 · 四步闭环</h2>'
      + '<div class="sec-desc">不要从头到尾看视频。按考点单位推进，每个考点 20-40 分钟闭环。</div></div></div>'
      + '<div class="strategy-grid">'
      + '<div class="strategy-card"><h4>01 · 先看星级</h4><p>五星先学，四星其次，三星只在刷题时补。时间永远不够，必须按分值排序。</p></div>'
      + '<div class="strategy-card"><h4>02 · 背原理与结论</h4><p>先读「一句话原理」理解为什么，再背「必背结论」。考场上大多数题靠结论秒杀。</p></div>'
      + '<div class="strategy-card"><h4>03 · 套模板做真题</h4><p>用「解题模板」照着做例题，再独立重做一遍。能复述步骤才算会。</p></div>'
      + '<div class="strategy-card"><h4>04 · 扫易错点</h4><p>每道错题回到考点，把易错点抄在错题旁。冲刺期只看这些。</p></div>'
      + "</div></section>";

    if (strategy.length) {
      html += '<section class="section"><div class="sec-head"><div><h2 class="sec-title">考场策略</h2>'
        + '<div class="sec-desc">决定 120 的不只是知识，还有时间分配和取舍。</div></div></div><div class="strategy-grid">'
        + strategy.map((it) => '<div class="strategy-card" style="--c:' + (it.color || "#5eead4") + '"><h4>' + esc(it.t) + "</h4><p>" + esc(it.d) + "</p></div>").join("")
        + "</div></section>";
    }

    $("#main").innerHTML = html;
  }

  /* ---------- 科目页 ---------- */
  function renderSubject() {
    const s = subjectOf(state.subject);
    const list = DATA[s.id] || [];
    let html = '<div class="subj-head" style="--c:' + s.color + '">'
      + '<div class="subj-title-row"><span class="nav-badge" style="--c:' + s.color + '">' + s.short + "</span>"
      + "<h1>" + s.name + "</h1>"
      + '<span class="pill">' + s.score + " 分</span>"
      + '<span class="pill hot">目标 ' + s.target + " 分</span></div>"
      + '<div class="subj-meta"><span>' + esc(s.split) + "</span><span>" + list.length + " 个考点</span><span>" + s.chapters.length + " 个章节</span></div>"
      + '<p style="color:var(--text-2);font-size:13.5px;max-width:720px;margin:12px 0 0">' + esc(s.intro) + "</p>"
      + '<div class="subj-prog"><div class="mini-bar"><i id="subjProgFill" style="width:' + (list.length ? Math.round(masteredCount(list) / list.length * 100) : 0) + '%"></i></div><span id="subjProgText">' + masteredCount(list) + " / " + list.length + " 已掌握</span></div>"
      + "</div>";

    if (EXTRA.subjectTips && EXTRA.subjectTips[s.id]) {
      html += '<div class="info-strip"><b>提分要点</b><span>' + esc(EXTRA.subjectTips[s.id]) + "</span></div>";
    } else {
      html += '<div class="info-strip"><b>提分要点</b><span>先背结论，再套模板，最后用真题检验。每个考点完成后点「标记已掌握」。</span></div>';
    }

    s.chapters.forEach((ch, idx) => {
      const pts = list.filter((p) => p.chapter === ch);
      if (!pts.length) return;
      html += '<section class="chapter-block" style="--c:' + s.color + '" id="ch-' + s.id + "-" + idx + '">'
        + '<div class="chapter-head"><span class="num">CH.' + String(idx + 1).padStart(2, "0") + "</span>"
        + "<h2>" + esc(ch) + '</h2><span class="count">' + pts.length + " 个考点</span></div>"
        + '<div class="card-grid">' + pts.map(cardHtml).join("") + "</div></section>";
    });

    $("#main").innerHTML = html;
  }

  /* ---------- 速查表 ---------- */
  function renderSheet() {
    const sheets = EXTRA.cheatsheets || [];
    const tabs = [{ id: "all", name: "全部" }].concat(SUBJECTS.map((s) => ({ id: s.id, name: s.name })));
    let html = '<div class="subj-head"><div class="subj-title-row"><h1>速查表</h1><span class="pill">考前 30 分钟只看这里</span></div>'
      + '<p style="color:var(--text-2);font-size:13.5px;max-width:760px;margin:0">公式、复杂度、字段、协议全部压缩成表。建议保存为书签，冲刺阶段每天扫一遍。</p></div>'
      + '<div class="sheet-tabs">'
      + tabs.map((t) => '<button class="sheet-tab ' + (state.sheet === t.id ? "active" : "") + '" data-sheet="' + t.id + '" style="--c:' + (t.id === "all" ? "#5eead4" : subjectOf(t.id).color) + '">' + t.name + "</button>").join("")
      + "</div>";

    const shown = sheets.filter((sh) => state.sheet === "all" || sh.subject === state.sheet);
    if (!shown.length) {
      html += '<div class="empty-state"><h3>暂无速查内容</h3><p>切换到其他科目看看。</p></div>';
    } else {
      shown.forEach((sh) => {
        const s = subjectOf(sh.subject);
        html += '<div class="sheet-card" style="--c:' + s.color + '"><h3>' + esc(sh.title) + (sh.note ? "<small>" + esc(sh.note) + "</small>" : "") + "</h3>"
          + '<div class="tbl-wrap">' + sh.html + "</div></div>";
      });
    }
    $("#main").innerHTML = html;
  }

  /* ---------- 真题演练 ---------- */
  function renderDrill() {
    const isComp = state.drillMode === "comp";
    const allDrills = getAllDrills();
    const allComp = getAllComp();
    const pool = isComp ? allComp : allDrills;
    const tabs = [{ id: "all", name: "全部" }].concat(SUBJECTS.map((s) => ({ id: s.id, name: s.name })));
    const shown = pool.filter((d) => state.drill === "all" || d.subject === state.drill);
    const answered = shown.filter((d) => drillAnswers[d.id] != null);
    const correct = answered.filter((d) => drillAnswers[d.id] === d.answer).length;

    let html = '<div class="subj-head"><div class="subj-title-row"><h1>真题演练</h1><span class="pill hot">选择 + 综合</span></div>'
      + '<p style="color:var(--text-2);font-size:13.5px;max-width:780px;margin:0">题目均为历年真题风格改编与专项练习。选择题先选后看解析；综合题先动笔写步骤，再展开逐条对照。做错立刻回到对应考点重背结论。</p></div>'
      + '<div class="drill-top"><div class="mode-switch">'
      + '<button class="mode-btn ' + (isComp ? "" : "active") + '" data-drill-mode="choice">选择题 <span>' + allDrills.length + "</span></button>"
      + '<button class="mode-btn ' + (isComp ? "active" : "") + '" data-drill-mode="comp">综合题 <span>' + allComp.length + "</span></button>"
      + "</div>"
      + '<div class="drill-score">' + (isComp ? "已展开 <b>" + shown.filter((d) => state.compOpen[d.id]).length + "</b> / " + shown.length : "已答 <b>" + answered.length + "</b> / " + shown.length + " · 正确 <b>" + correct + "</b>") + "</div></div>"
      + '<div class="drill-tabs">'
      + tabs.map((t) => '<button class="drill-tab ' + (state.drill === t.id ? "active" : "") + '" data-drill-tab="' + t.id + '" style="--c:' + (t.id === "all" ? "#5eead4" : subjectOf(t.id).color) + '">' + t.name + "</button>").join("")
      + "</div>";

    if (!shown.length) {
      html += '<div class="empty-state"><h3>暂无题目</h3><p>切换科目或稍后再来。</p></div>';
    } else if (isComp) {
      shown.forEach((d, idx) => {
        const s = subjectOf(d.subject);
        const open = !!state.compOpen[d.id];
        html += '<div class="drill-card comp-card" style="--c:' + s.color + '">'
          + '<div class="p-top" style="margin-bottom:10px"><span class="pill">' + s.name + '</span><span class="p-chapter">' + esc(d.tag || "综合题") + (d.score ? " · " + esc(d.score) : "") + "</span></div>"
          + '<div class="comp-title"><span class="q-index">' + String(idx + 1).padStart(2, "0") + "</span>" + esc(d.title || "综合应用题") + "</div>"
          + '<div class="drill-q">' + nl(d.q) + "</div>"
          + '<button class="btn comp-toggle" data-comp-toggle="' + d.id + '">' + (open ? "收起解析" : "查看解题步骤与答案") + "</button>";
        if (open) {
          html += '<div class="comp-analysis"><div class="comp-label">解题步骤</div><ol class="d-method">'
            + (d.analysis || []).map((a) => "<li>" + nl(a) + "</li>").join("")
            + "</ol>"
            + '<div class="comp-answer"><b>参考答案</b><br>' + nl(d.answer) + "</div></div>";
        }
        html += "</div>";
      });
    } else {
      shown.forEach((d, idx) => {
        const chosen = drillAnswers[d.id];
        const done = chosen != null;
        const s = subjectOf(d.subject);
        html += '<div class="drill-card ' + (done ? "answered" : "") + '" style="--c:' + s.color + '">'
          + '<div class="p-top" style="margin-bottom:10px"><span class="pill">' + s.name + '</span><span class="p-chapter">' + esc(d.tag || "选择题") + "</span></div>"
          + '<div class="drill-q"><span class="q-index">' + String(idx + 1).padStart(2, "0") + "</span>" + nl(d.q) + "</div>"
          + '<div class="opts">'
          + d.options.map((op, oi) => {
            let cls = "opt";
            if (done) {
              if (oi === d.answer) cls += " correct";
              else if (oi === chosen) cls += " wrong";
            }
            return '<button class="' + cls + '" data-drill="' + d.id + '" data-opt="' + oi + '"><span class="k">' + "ABCD"[oi] + "</span><span>" + esc(op) + "</span></button>";
          }).join("")
          + "</div>";
        if (done) {
          const ok = chosen === d.answer;
          html += '<div class="drill-analysis"><b>' + (ok ? "回答正确" : "回答错误 · 正确答案 " + "ABCD"[d.answer]) + "</b><br>" + nl(d.analysis) + "</div>";
        }
        html += "</div>";
      });
    }
    $("#main").innerHTML = html;
  }

  /* ---------- 路线 ---------- */
  function renderPlan() {
    const roadmap = EXTRA.roadmap || [];
    const strategy = EXTRA.strategy || [];
    let html = '<div class="subj-head"><div class="subj-title-row"><h1>120 分路线</h1><span class="pill hot">目标 120 / 150</span></div>'
      + '<p style="color:var(--text-2);font-size:13.5px;max-width:780px;margin:0">假设每天可投入 3-4 小时。核心原则：<b>按分值排序、按题型闭环、按错题回收</b>。不追求学完所有细节，只追求考场上会做的题不丢分。</p></div>'
      + '<div class="strategy-grid" style="margin-bottom:30px">'
      + '<div class="strategy-card" style="--c:#5eead4"><h4>选择题 62-70 / 80</h4><p>40 题控制在 50-55 分钟。会就秒选，不会先标记跳过。目标正确率 80%。</p></div>'
      + '<div class="strategy-card" style="--c:#fbbf24"><h4>综合题 50-58 / 70</h4><p>7 题留 110-120 分钟。按模板写步骤，结果错也能拿过程分。</p></div>'
      + '<div class="strategy-card" style="--c:#c084fc"><h4>先保结构分</h4><p>算法题先写思路和注释再补代码；组成原理写清公式和代入过程。</p></div>'
      + "</div>";

    html += '<section class="section" style="margin-top:0"><div class="sec-head"><div><h2 class="sec-title">四阶段推进</h2><div class="sec-desc">每一阶段都有明确的验收标准，达不到就不进入下一阶段。</div></div></div>'
      + '<div class="roadmap">'
      + roadmap.map((ph) => {
        const c = ph.color || "#5eead4";
        return '<div class="phase" style="--c:' + c + '">'
          + "<h3>" + esc(ph.phase) + '<span class="pill" style="color:' + c + ';border-color:' + c + '55">' + esc(ph.duration) + "</span></h3>"
          + '<div class="goal">' + esc(ph.goal) + "</div>"
          + '<ul class="task-list">' + (ph.tasks || []).map((t) => "<li>" + esc(t) + "</li>").join("") + "</ul>"
          + '<div class="check">验收：<b>' + esc(ph.check) + "</b></div>"
          + "</div>";
      }).join("")
      + "</div></section>";

    if (strategy.length) {
      html += '<section class="section"><div class="sec-head"><div><h2 class="sec-title">时间与取舍</h2></div></div><div class="strategy-grid">'
        + strategy.map((it) => '<div class="strategy-card" style="--c:' + (it.color || "#5eead4") + '"><h4>' + esc(it.t) + "</h4><p>" + esc(it.d) + "</p></div>").join("")
        + "</div></section>";
    }
    $("#main").innerHTML = html;
  }

  /* ---------- 抽屉 ---------- */
  function openPoint(id) {
    const p = pointOf(id);
    if (!p) return;
    state.point = id;
    const s = subjectOf(p.subject);
    const body = $("#drawerBody");
    body.style.setProperty("--c", s.color);
    body.innerHTML = '<div class="d-eyebrow">' + s.name + " · " + esc(p.chapter) + "</div>"
      + '<h1 class="d-title">' + esc(p.title) + "</h1>"
      + '<div class="d-stars" style="--c:' + s.color + '">' + starsHtml(p.stars)
      + '<span class="pill hot">' + esc(p.freq) + '</span><span class="pill">' + esc(p.form) + "</span></div>"
      + '<div class="d-sec"><div class="d-label">一句话原理</div><div class="d-essence">' + nl(p.essence) + "</div></div>"
      + '<div class="d-sec"><div class="d-label">必背结论</div><ul class="d-keys">' + (p.keys || []).map((k) => "<li>" + nl(k) + "</li>").join("") + "</ul></div>"
      + '<div class="d-sec"><div class="d-label">解题模板</div><ol class="d-method">' + (p.method || []).map((m) => "<li>" + nl(m) + "</li>").join("") + "</ol></div>"
      + '<div class="d-sec"><div class="d-label">典型真题</div><div class="d-example">'
      + '<div class="d-q">' + nl(p.example.q) + "</div>"
      + '<div class="d-analysis">' + (p.example.analysis || []).map((a) => "· " + nl(a)).join("<br>") + "</div>"
      + '<div class="d-answer">结论：' + nl(p.example.answer) + "</div></div></div>"
      + '<div class="d-sec"><div class="d-label">易错点</div><ul class="d-traps">' + (p.traps || []).map((t) => "<li>" + nl(t) + "</li>").join("") + "</ul></div>"
      + '<div class="d-actions"><button class="master-btn ' + (isMastered(p.id) ? "on" : "") + '" data-master="' + p.id + '">'
      + (isMastered(p.id) ? "已掌握 · 点击取消" : "标记为已掌握") + "</button></div>";
    $("#drawer").classList.add("open");
    $("#drawer").setAttribute("aria-hidden", "false");
    $("#drawerMask").classList.add("show");
    body.scrollTop = 0;
    $("#sidebar").classList.remove("open");
    $("#sidebarMask").classList.remove("show");
  }

  function closeDrawer() {
    $("#drawer").classList.remove("open");
    $("#drawer").setAttribute("aria-hidden", "true");
    $("#drawerMask").classList.remove("show");
  }

  function toggleMaster(id) {
    if (progress[id]) delete progress[id];
    else progress[id] = Date.now();
    save(PROGRESS_KEY, progress);
    updateProgressUI();
    renderSidebar();
    const btn = $("[data-master]");
    if (btn) {
      const on = isMastered(id);
      btn.classList.toggle("on", on);
      btn.textContent = on ? "已掌握 · 点击取消" : "标记为已掌握";
    }
    toast(isMastered(id) ? "已标记掌握 · 继续保持" : "已取消掌握标记");
  }

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  /* ---------- 搜索 ---------- */
  function searchPoints(q) {
    const key = q.toLowerCase().replace(/\s+/g, "");
    return ALL_POINTS.filter((p) => {
      const hay = [p.title, p.chapter, p.essence, (p.keys || []).join(" "), (p.method || []).join(" "), (p.traps || []).join(" "), p.example && p.example.q ? p.example.q : ""].join(" ").toLowerCase();
      return hay.indexOf(key) > -1 || hay.replace(/\s+/g, "").indexOf(key) > -1;
    });
  }

  function renderSearch(q) {
    const box = $("#searchResults");
    if (!q.trim()) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    const hits = searchPoints(q).slice(0, 12);
    if (!hits.length) {
      box.hidden = false;
      box.innerHTML = '<div class="sr-empty">没有找到「' + esc(q) + "」，试试：KMP、Cache、页面置换、TCP、子网划分</div>";
      return;
    }
    let html = "";
    let last = null;
    hits.forEach((p) => {
      if (p.subject !== last) {
        html += '<div class="sr-group-label">' + subjectOf(p.subject).name + "</div>";
        last = p.subject;
      }
      html += '<button class="sr-item" data-point="' + p.id + '"><b>' + hl(p.title, q) + "</b><small>" + esc(p.chapter) + " · " + hl(p.essence, q) + "</small></button>";
    });
    box.hidden = false;
    box.innerHTML = html;
  }

  /* ---------- 视图切换 ---------- */
  function setView(view) {
    state.view = view;
    if (view === "subject") renderSubject();
    else if (view === "sheet") renderSheet();
    else if (view === "drill") renderDrill();
    else if (view === "plan") renderPlan();
    else renderHome();
    renderSidebar();
    updateProgressUI();
    $("#sidebar").classList.remove("open");
    $("#sidebarMask").classList.remove("show");
    $("#searchResults").hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSubject(id, chapter) {
    state.subject = id;
    state.chapter = chapter || null;
    setView("subject");
    if (chapter) {
      const s = subjectOf(id);
      const idx = s.chapters.indexOf(chapter);
      if (idx > -1) {
        setTimeout(() => {
          const el = document.getElementById("ch-" + id + "-" + idx);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    }
  }

  /* ---------- 事件 ---------- */
  document.addEventListener("click", function (e) {
    const t = e.target;

    const pointEl = t.closest("[data-point]");
    if (pointEl) {
      openPoint(pointEl.getAttribute("data-point"));
      $("#searchResults").hidden = true;
      return;
    }
    if (t.closest("#drawerClose") || t.closest("#drawerMask")) { closeDrawer(); return; }
    if (t.closest("#menuBtn")) {
      $("#sidebar").classList.toggle("open");
      $("#sidebarMask").classList.toggle("show", $("#sidebar").classList.contains("open"));
      return;
    }
    if (t.closest("#sidebarMask")) {
      $("#sidebar").classList.remove("open");
      $("#sidebarMask").classList.remove("show");
      return;
    }

    const goto = t.closest("[data-goto]");
    if (goto) { openSubject(goto.getAttribute("data-goto"), goto.getAttribute("data-chapter")); return; }

    const subj = t.closest("[data-subject]");
    if (subj) { openSubject(subj.getAttribute("data-subject")); return; }

    const view = t.closest("[data-view]");
    if (view) {
      e.preventDefault();
      setView(view.getAttribute("data-view"));
      return;
    }

    const master = t.closest("[data-master]");
    if (master) { toggleMaster(master.getAttribute("data-master")); return; }

    const sheet = t.closest("[data-sheet]");
    if (sheet) { state.sheet = sheet.getAttribute("data-sheet"); renderSheet(); return; }

    const dtab = t.closest("[data-drill-tab]");
    if (dtab) { state.drill = dtab.getAttribute("data-drill-tab"); renderDrill(); return; }

    const dmode = t.closest("[data-drill-mode]");
    if (dmode) { state.drillMode = dmode.getAttribute("data-drill-mode"); renderDrill(); return; }

    const ctoggle = t.closest("[data-comp-toggle]");
    if (ctoggle) {
      const cid = ctoggle.getAttribute("data-comp-toggle");
      state.compOpen[cid] = !state.compOpen[cid];
      renderDrill();
      return;
    }

    const opt = t.closest("[data-drill]");
    if (opt) {
      const id = opt.getAttribute("data-drill");
      const oi = Number(opt.getAttribute("data-opt"));
      if (drillAnswers[id] != null) return;
      drillAnswers[id] = oi;
      save(DRILL_KEY, drillAnswers);
      renderDrill();
      return;
    }

    if (!t.closest(".search-wrap")) {
      $("#searchResults").hidden = true;
    }
  });

  $("#globalSearch").addEventListener("input", function (e) {
    renderSearch(e.target.value);
  });
  $("#globalSearch").addEventListener("focus", function (e) {
    if (e.target.value.trim()) renderSearch(e.target.value);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== $("#globalSearch")) {
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      e.preventDefault();
      $("#globalSearch").focus();
    }
    if (e.key === "Escape") {
      closeDrawer();
      $("#searchResults").hidden = true;
      $("#sidebar").classList.remove("open");
      $("#sidebarMask").classList.remove("show");
    }
  });

  /* ---------- 启动 ---------- */
  renderSidebar();
  renderHome();
  updateProgressUI();

  if (!ALL_POINTS.length) {
    $("#main").innerHTML = '<div class="empty-state"><h3>考点数据加载失败</h3><p>请确认 data-ds.js / data-co.js / data-os.js / data-net.js 与 index.html 在同一目录。</p></div>';
  }
})();
