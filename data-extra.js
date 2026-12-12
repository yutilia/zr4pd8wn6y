/* ===== 408 冲刺 · 速查表 / 真题演练 / 路线 ===== */
window.EXTRA = {
  subjectTips: {
    ds: "选择题靠「性质 + 复杂度 + 手算」秒杀：树的性质、排序稳定性、图算法复杂度必须条件反射。算法题先写清楚思路和边界，再补代码，结构分比结果分更稳。",
    co: "组成原理是计算题主战场：Cache 地址划分、补码/浮点、流水线加速比、DMA 流程，四类题必须能独立写出完整过程。公式写对、代入正确，结果错也能拿大半分。",
    os: "操作系统题型高度固定：PV 操作、银行家算法、页面置换、地址转换、磁盘调度。把每类题的表格画法和判断顺序练成模板，考场上直接套。",
    net: "网络是最容易「背完就得分」的科目：子网划分、CRC、最小帧长、TCP 窗口与拥塞控制，全部是固定公式。先把计算题拿满，再补协议细节。"
  },

  strategy: [
    { t: "选择题 50-55 分钟", d: "40 题平均 80 秒一题。会做的秒选，卡住的先标记跳过，最后统一回看。目标正确率 80%，即 64 分以上。", color: "#5eead4" },
    { t: "综合题按分值分配", d: "7 道大题共 70 分，留 110-120 分钟。先做最有把握的，算法题不要空着，写思路也能得分。", color: "#fbbf24" },
    { t: "过程分大于结果分", d: "组成原理写公式和代入过程，操作系统画表格，网络写清地址划分。结果错但步骤对，仍能拿 60%-80% 的分。", color: "#c084fc" },
    { t: "不会就写相关结论", d: "完全没思路时，把该考点的必背结论、公式、判断条件写上去，按点给分。宁可多写，不要留白。", color: "#60a5fa" }
  ],

  roadmap: [
    {
      phase: "第一阶段 · 打地基", duration: "约 4 周", color: "#5eead4",
      goal: "拿下数据结构与组成原理的高频计算题，建立四科框架。",
      tasks: [
        "数据结构：线性表、栈队列、树与二叉树、图、查找、排序全部过一遍，重点手算遍历序列、树的性质、哈夫曼、最短路径。",
        "组成原理：数据表示（补码/浮点）、存储系统（Cache/主存扩展）、指令系统、CPU 数据通路、流水线。",
        "每学完一个考点，当场做 2-3 道选择题，并把必背结论抄成一页纸。",
        "每天 30 分钟复述前一天内容，讲不出来就回去重看。"
      ],
      check: "能独立完成 Cache 地址划分、IEEE 754 转换、二叉树遍历还原、Dijkstra 手算表。"
    },
    {
      phase: "第二阶段 · 补短板", duration: "约 3 周", color: "#fbbf24",
      goal: "操作系统与计算机网络全部考点过完，开始接触综合题。",
      tasks: [
        "操作系统：进程状态、调度计算、PV 操作、银行家算法、分页/分段地址转换、页面置换、文件与磁盘。",
        "计算机网络：分层与协议、CRC/海明码、滑动窗口、CSMA/CD、IP 子网划分、TCP 连接与拥塞控制、DNS/HTTP。",
        "开始做每科的综合应用题，严格按「读题 → 列公式 → 代入 → 写结论」四步书写。",
        "建立错题本：只记错误原因和对应考点编号，不抄整题。"
      ],
      check: "PV 操作能默写生产者-消费者；子网划分 30 秒内出结果；页面置换表格不画错。"
    },
    {
      phase: "第三阶段 · 真题套卷", duration: "约 3 周", color: "#c084fc",
      goal: "用整套真题训练时间分配和取舍，把分数稳定在 110 以上。",
      tasks: [
        "每周 2 套完整真题，严格计时 180 分钟，选择题控制在 55 分钟内。",
        "每套卷复盘 2 小时：按科目统计失分，回到对应考点卡片重背结论。",
        "综合题重点练书写规范：分步、编号、写公式、标单位。",
        "整理「高频失分点清单」，控制在 20 条以内，反复看。"
      ],
      check: "连续两套真题达到 110+，选择题稳定 60+。"
    },
    {
      phase: "第四阶段 · 冲刺", duration: "约 2 周", color: "#60a5fa",
      goal: "只做三件事：扫速查表、重做错题、背易错点，把分数抬到 120。",
      tasks: [
        "每天早晚各扫一遍速查表，重点公式必须脱口而出。",
        "重做错题本上的题，做对的划掉，做错的标红。",
        "按科目过一遍全部五星考点的「易错点」，避免低级失误。",
        "考前 3 天不做新题，只回顾高频结论和解题模板，保持手感。"
      ],
      check: "模考稳定 120 左右，选择题 65+，综合题会做的部分基本不丢分。"
    }
  ],

  cheatsheets: [
    {
      subject: "ds", title: "排序算法全家桶", note: "时间 / 空间 / 稳定性，选择题必考",
      html: `
      <table class="tbl">
        <thead><tr><th>算法</th><th>平均时间</th><th>最坏时间</th><th>空间</th><th>稳定性</th><th>关键特征</th></tr></thead>
        <tbody>
          <tr><td>直接插入</td><td class="mono">O(n²)</td><td class="mono">O(n²)</td><td class="mono">O(1)</td><td>稳定</td><td>基本有序时接近 O(n)</td></tr>
          <tr><td>希尔排序</td><td class="mono">O(n^1.3)</td><td class="mono">O(n²)</td><td class="mono">O(1)</td><td>不稳定</td><td>增量序列，组内插入</td></tr>
          <tr><td>冒泡排序</td><td class="mono">O(n²)</td><td class="mono">O(n²)</td><td class="mono">O(1)</td><td>稳定</td><td>每趟可确定一个最值</td></tr>
          <tr><td>快速排序</td><td class="mono">O(n log n)</td><td class="mono">O(n²)</td><td class="mono">O(log n)</td><td>不稳定</td><td>基本有序时最坏，划分是核心</td></tr>
          <tr><td>简单选择</td><td class="mono">O(n²)</td><td class="mono">O(n²)</td><td class="mono">O(1)</td><td>不稳定</td><td>比较次数与初始序列无关</td></tr>
          <tr><td>堆排序</td><td class="mono">O(n log n)</td><td class="mono">O(n log n)</td><td class="mono">O(1)</td><td>不稳定</td><td>建堆 O(n)，适合取前 k 大</td></tr>
          <tr><td>二路归并</td><td class="mono">O(n log n)</td><td class="mono">O(n log n)</td><td class="mono">O(n)</td><td>稳定</td><td>外部排序基础，归并趟数 ⌈log₂m⌉</td></tr>
          <tr><td>基数排序</td><td class="mono">O(d(n+r))</td><td class="mono">O(d(n+r))</td><td class="mono">O(r)</td><td>稳定</td><td>非比较排序，按位分配收集</td></tr>
        </tbody>
      </table>`
    },
    {
      subject: "ds", title: "树与图核心公式", note: "手算题直接套",
      html: `
      <table class="tbl">
        <thead><tr><th>主题</th><th>结论 / 公式</th></tr></thead>
        <tbody>
          <tr><td>二叉树结点关系</td><td>叶子数 <b>n₀ = n₂ + 1</b>，总结点 n = n₀ + n₁ + n₂</td></tr>
          <tr><td>第 i 层最多结点</td><td class="mono">2^(i-1)</td></tr>
          <tr><td>高度 h 最多结点</td><td class="mono">2^h - 1</td></tr>
          <tr><td>n 个结点最小高度</td><td class="mono">⌈log₂(n+1)⌉</td></tr>
          <tr><td>完全二叉树编号</td><td>结点 i 的左孩子 2i，右孩子 2i+1，父结点 ⌊i/2⌋</td></tr>
          <tr><td>完全二叉树叶子数</td><td class="mono">⌊(n+1)/2⌋</td></tr>
          <tr><td>哈夫曼树 WPL</td><td>所有叶子权值 × 路径长度之和，WPL 最小</td></tr>
          <tr><td>连通图最少边</td><td>n 个顶点连通至少 <b>n-1</b> 条边；强连通有向图至少 n 条边</td></tr>
          <tr><td>邻接矩阵 / 邻接表</td><td class="mono">O(n²) / O(n+e)</td></tr>
          <tr><td>Prim</td><td><span class="mono">O(n²)</span>，适合稠密图</td></tr>
          <tr><td>Kruskal</td><td><span class="mono">O(e log e)</span>，适合稀疏图</td></tr>
          <tr><td>Dijkstra / Floyd</td><td><span class="mono">O(n²) / O(n³)</span>，单源非负 / 多源</td></tr>
          <tr><td>拓扑排序</td><td><span class="mono">O(n+e)</span>，有环则无拓扑序列</td></tr>
        </tbody>
      </table>`
    },
    {
      subject: "co", title: "存储系统与 Cache 计算", note: "综合题必考，地址划分是核心",
      html: `
      <table class="tbl">
        <thead><tr><th>项目</th><th>公式 / 规则</th></tr></thead>
        <tbody>
          <tr><td>平均访问时间</td><td>h × Tc + (1 - h) × Tm（h 为命中率）</td></tr>
          <tr><td>直接映射地址</td><td>标记 | 行号 | 块内地址</td></tr>
          <tr><td>全相联地址</td><td>标记 | 块内地址</td></tr>
          <tr><td>组相联地址</td><td>标记 | 组号 | 块内地址</td></tr>
          <tr><td>块内地址位数</td><td class="mono">log₂(块大小)</td></tr>
          <tr><td>行号位数</td><td class="mono">log₂(Cache 行数)</td></tr>
          <tr><td>组号位数</td><td class="mono">log₂(Cache 组数)</td></tr>
          <tr><td>标记位数</td><td>主存地址位数 - 行号/组号位数 - 块内地址位数</td></tr>
          <tr><td>主存块数</td><td class="mono">主存容量 / 块大小</td></tr>
          <tr><td>写策略</td><td>写直达（Write Through）＋写缓存；写回（Write Back）需脏位</td></tr>
          <tr><td>替换算法</td><td>随机、FIFO、LRU、LFU；全相联和组相联需要替换</td></tr>
          <tr><td>芯片扩展</td><td>所需芯片数 = 目标容量 / 单片容量；字扩展用片选，位扩展并联</td></tr>
          <tr><td>虚拟存储</td><td>虚地址 = 虚页号 | 页内偏移；TLB 命中可跳过页表</td></tr>
        </tbody>
      </table>`
    },
    {
      subject: "co", title: "数据表示与运算", note: "补码 / 浮点 / 溢出判断",
      html: `
      <table class="tbl">
        <thead><tr><th>项目</th><th>结论</th></tr></thead>
        <tbody>
          <tr><td>n 位补码范围</td><td class="mono">-2^(n-1) ~ 2^(n-1) - 1</td></tr>
          <tr><td>n 位原码 / 反码范围</td><td class="mono">-(2^(n-1) - 1) ~ 2^(n-1) - 1</td></tr>
          <tr><td>8 位补码</td><td class="mono">-128 ~ 127，1000 0000 表示 -128</td></tr>
          <tr><td>补码运算</td><td>减法转加法：[A-B]补 = [A]补 + [-B]补</td></tr>
          <tr><td>溢出判断</td><td>双符号位不同则溢出；或最高位进位与次高位进位不同则溢出</td></tr>
          <tr><td>IEEE 754 单精度</td><td>1 位符号 + 8 位阶码 + 23 位尾数，偏移量 <b>127</b></td></tr>
          <tr><td>IEEE 754 双精度</td><td>1 位符号 + 11 位阶码 + 52 位尾数，偏移量 <b>1023</b></td></tr>
          <tr><td>规格化真值</td><td class="mono">(-1)^S × 1.M × 2^(E - 127)</td></tr>
          <tr><td>浮点加减步骤</td><td>对阶（小阶向大阶看齐）→ 尾数求和 → 规格化 → 舍入 → 判断溢出</td></tr>
          <tr><td>浮点溢出</td><td>阶码溢出才是真溢出；尾数溢出可通过右规修正</td></tr>
        </tbody>
      </table>`
    },
    {
      subject: "os", title: "调度与页面置换", note: "画表算时间，按模板走",
      html: `
      <table class="tbl">
        <thead><tr><th>算法</th><th>规则</th><th>特点</th></tr></thead>
        <tbody>
          <tr><td>FCFS</td><td>按到达顺序</td><td>简单，短作业等待久</td></tr>
          <tr><td>SJF / SPN</td><td>选运行时间最短</td><td>平均周转最短，可能饥饿</td></tr>
          <tr><td>优先级</td><td>优先级高先运行</td><td>分抢占 / 非抢占</td></tr>
          <tr><td>时间片轮转</td><td>固定时间片循环</td><td>响应快，切换开销大</td></tr>
          <tr><td>多级反馈队列</td><td>队列优先级递减、时间片递增</td><td>综合性能最好</td></tr>
          <tr><td>OPT</td><td>淘汰未来最久不用的页</td><td>缺页最少，无法实现</td></tr>
          <tr><td>FIFO</td><td>淘汰最先进入的页</td><td>可能出现 Belady 异常</td></tr>
          <tr><td>LRU</td><td>淘汰最近最久未使用的页</td><td>性能接近 OPT，开销大</td></tr>
          <tr><td>CLOCK</td><td>环形扫描访问位</td><td>LRU 的近似实现</td></tr>
        </tbody>
      </table>
      <div class="table-note">周转时间 = 完成时间 - 到达时间；带权周转时间 = 周转时间 / 服务时间；等待时间 = 周转时间 - 服务时间。</div>`
    },
    {
      subject: "os", title: "同步互斥与死锁模板", note: "PV 顺序、银行家算法",
      html: `
      <table class="tbl">
        <thead><tr><th>场景</th><th>信号量设置</th></tr></thead>
        <tbody>
          <tr><td>生产者-消费者</td><td>empty = n，full = 0，mutex = 1；先 P(empty) 再 P(mutex)，V 顺序相反</td></tr>
          <tr><td>读者-写者</td><td>rw = 1 控制读写互斥，mutex = 1 保护读者计数 count</td></tr>
          <tr><td>哲学家进餐</td><td>每根筷子一个信号量 = 1；或限制最多 4 人同时拿筷子避免死锁</td></tr>
          <tr><td>理发师</td><td>customers 计数、barber 信号量、mutex 保护等待人数</td></tr>
          <tr><td>死锁四个条件</td><td>互斥、请求并保持、不可剥夺、循环等待，缺一不可</td></tr>
          <tr><td>预防死锁</td><td>破坏任一条件：一次性分配、可剥夺、按序申请资源</td></tr>
          <tr><td>避免死锁</td><td>银行家算法：每次分配前判断是否存在安全序列</td></tr>
          <tr><td>安全 / 不安全</td><td>安全状态一定不死锁；不安全状态可能死锁，但不等于一定死锁</td></tr>
          <tr><td>地址转换</td><td>页号 = 逻辑地址 / 页大小，页内偏移 = 逻辑地址 % 页大小</td></tr>
          <tr><td>页面数</td><td>页表项数 = 2^页号位数；多级页表按页大小拆分页号</td></tr>
        </tbody>
      </table>`
    },
    {
      subject: "net", title: "协议栈与设备全景", note: "协议归属 + PDU + 设备，一表搞定",
      html: `
      <table class="tbl">
        <thead><tr><th>层次</th><th>典型协议</th><th>PDU</th><th>设备</th></tr></thead>
        <tbody>
          <tr><td>应用层</td><td>HTTP(80)、HTTPS(443)、DNS(53)、FTP(20/21)、SMTP(25)、POP3(110)、IMAP(143)、DHCP(67/68)、TFTP(69)</td><td>报文</td><td>—</td></tr>
          <tr><td>传输层</td><td>TCP、UDP</td><td>报文段 / 用户数据报</td><td>—</td></tr>
          <tr><td>网络层</td><td>IP、ICMP、ARP、IGMP、NAT</td><td>分组（数据报）</td><td>路由器、三层交换机</td></tr>
          <tr><td>数据链路层</td><td>Ethernet、PPP、HDLC、CSMA/CD、CSMA/CA</td><td>帧</td><td>交换机、网桥</td></tr>
          <tr><td>物理层</td><td>RS-232、光纤/双绞线规范</td><td>比特</td><td>中继器、集线器</td></tr>
        </tbody>
      </table>
      <div class="table-note">ARP 属于网络层（作用：IP → MAC）；ICMP 承载在 IP 分组中；DNS 默认使用 UDP，区域传送使用 TCP。</div>`
    },
    {
      subject: "net", title: "关键计算公式", note: "计算题得分点",
      html: `
      <table class="tbl">
        <thead><tr><th>项目</th><th>公式</th></tr></thead>
        <tbody>
          <tr><td>奈奎斯特</td><td><span class="mono">C = 2W log₂(V)</span>，无噪声理想信道</td></tr>
          <tr><td>香农</td><td><span class="mono">C = W log₂(1 + S/N)</span>，有噪声信道</td></tr>
          <tr><td>信噪比换算</td><td><span class="mono">dB = 10 log₁₀(S/N)</span></td></tr>
          <tr><td>发送时延</td><td><span class="mono">L / R</span>，数据长度 / 发送速率</td></tr>
          <tr><td>传播时延</td><td><span class="mono">d / v</span>，距离 / 传播速度</td></tr>
          <tr><td>时延带宽积</td><td><span class="mono">传播时延 × 带宽</span>，链路中可容纳的比特数</td></tr>
          <tr><td>信道利用率</td><td>发送时延 / (发送时延 + RTT)</td></tr>
          <tr><td>CSMA/CD 最小帧长</td><td class="mono">2 × τ × C</td><td>争用期 × 数据率</td></tr>
          <tr><td>CRC 校验位</td><td>生成多项式最高次幂（阶数）</td></tr>
          <tr><td>海明码</td><td class="mono">2^k ≥ n + k + 1</td><td>k 为校验位数</td></tr>
          <tr><td>可用主机数</td><td class="mono">2^h - 2</td><td>h 为主机位数</td></tr>
          <tr><td>子网数</td><td class="mono">2^借位数</td></tr>
          <tr><td>以太网帧</td><td>最小 64B，最大 1518B；MAC 地址 6B</td></tr>
          <tr><td>TCP 序号</td><td>确认号 = 期望收到的下一个字节序号</td></tr>
        </tbody>
      </table>`
    }
  ],

  drills: [
    {
      id: "q-ds-1", subject: "ds", tag: "线性表 · 指针操作",
      q: "在单链表中，若指针 p 指向某结点，要在 p 之后插入指针 s 指向的新结点，正确的操作顺序是：",
      options: [
        "s->next = p->next; p->next = s;",
        "p->next = s; s->next = p->next;",
        "s->next = p; p->next = s;",
        "p->next = s->next; s->next = p;"
      ],
      answer: 0,
      analysis: "必须先让新结点接住 p 原来的后继，再改 p 的指针。若先执行 p->next = s，就丢失了原后继的地址。顺序：s->next = p->next; p->next = s; 时间复杂度 O(1)。"
    },
    {
      id: "q-ds-2", subject: "ds", tag: "栈队列 · 循环队列",
      q: "循环队列存储在数组 Q[0..MaxSize-1] 中，front 指向队头元素，rear 指向队尾元素的下一个位置，则当前队列中元素个数为：",
      options: [
        "(rear - front + MaxSize) % MaxSize",
        "(front - rear + MaxSize) % MaxSize",
        "rear - front",
        "rear - front + 1"
      ],
      answer: 0,
      analysis: "循环队列元素个数 = (rear - front + MaxSize) % MaxSize。加 MaxSize 再取模是为了处理 rear 绕回数组头部、rear < front 的情况。若 front 指向队头前一个位置，公式会不同，审题时要看清 front 的定义。"
    },
    {
      id: "q-ds-3", subject: "ds", tag: "串 · KMP",
      q: "模式串为 ababaa，采用 next[1] = 0 的定义，则 next[6] 的值为：",
      options: ["2", "3", "4", "5"],
      answer: 2,
      analysis: "next 数组刻画的是「失配后模式串应右移到哪里」。对 ababaa：next[1]=0，next[2]=1，next[3]=1，next[4]=2，next[5]=3，next[6]=4。规律：next[j] 等于前 j-1 个字符的最长相等前后缀长度加 1。"
    },
    {
      id: "q-ds-4", subject: "ds", tag: "树 · 完全二叉树",
      q: "一棵完全二叉树共有 1000 个结点，则其叶子结点的个数为：",
      options: ["499", "500", "501", "512"],
      answer: 1,
      analysis: "完全二叉树中 n₀ = ⌊(n+1)/2⌋ = ⌊1001/2⌋ = 500。也可由 n = 1000（偶数）推出 n₁ = 1，再由 n₀ = n₂ + 1 与 n₀ + n₁ + n₂ = 1000 解得 n₀ = 500。"
    },
    {
      id: "q-ds-5", subject: "ds", tag: "排序 · 复杂度与稳定性",
      q: "下列排序算法中，最坏情况下时间复杂度为 O(n log n) 且不稳定的是：",
      options: ["归并排序", "快速排序", "堆排序", "冒泡排序"],
      answer: 2,
      analysis: "归并排序最坏 O(n log n) 但稳定；快速排序最坏 O(n²)；冒泡排序最坏 O(n²) 且稳定；堆排序最坏 O(n log n)、空间 O(1)、不稳定，符合条件。"
    },
    {
      id: "q-ds-6", subject: "ds", tag: "图 · 最短路径",
      q: "使用 Dijkstra 算法求单源最短路径，要求图中：",
      options: [
        "不能有环",
        "边权不能为负",
        "必须是连通图",
        "必须是稠密图"
      ],
      answer: 1,
      analysis: "Dijkstra 基于贪心，每次选当前距离最小的未确定结点并认为其最短距离已确定。若存在负权边，后加入的负边可能使已确定的最短路变短，算法失效。图可以带环、可以不连通；稠密稀疏都能做，只是复杂度不同。"
    },

    {
      id: "q-co-1", subject: "co", tag: "数据表示 · 补码",
      q: "8 位补码所能表示的整数范围是：",
      options: ["-127 ~ 127", "-128 ~ 127", "-128 ~ 128", "-127 ~ 128"],
      answer: 1,
      analysis: "n 位补码范围是 -2^(n-1) ~ 2^(n-1) - 1，n = 8 时为 -128 ~ 127。其中 1000 0000 表示 -128，0000 0000 表示 0，补码中 0 只有一种表示。原码和反码的范围才是 -127 ~ 127。"
    },
    {
      id: "q-co-2", subject: "co", tag: "浮点数 · IEEE 754",
      q: "IEEE 754 单精度浮点数由 1 位符号、8 位阶码和 23 位尾数组成，其阶码偏移量为：",
      options: ["127", "128", "1023", "255"],
      answer: 0,
      analysis: "单精度阶码 8 位，偏移量为 2^(8-1) - 1 = 127；双精度阶码 11 位，偏移量为 2^(11-1) - 1 = 1023。真值 = (-1)^S × 1.M × 2^(E-127)。"
    },
    {
      id: "q-co-3", subject: "co", tag: "存储 · Cache 地址划分",
      q: "某计算机主存容量 4KB，按字节编址；Cache 共 16 行，每块 16B，采用直接映射。则主存地址中标记（tag）字段的位数为：",
      options: ["4", "6", "8", "10"],
      answer: 0,
      analysis: "主存 4KB = 2^12 B，地址 12 位。块大小 16B = 2^4，块内地址 4 位；Cache 16 行 = 2^4，行号 4 位；标记 = 12 - 4 - 4 = 4 位。"
    },
    {
      id: "q-co-4", subject: "co", tag: "流水线 · 加速比",
      q: "某流水线由 5 段组成，每段执行时间均为 1 个时钟周期。连续执行 100 条指令，理想情况下流水线的加速比约为：",
      options: ["4.0", "4.8", "5.0", "20.0"],
      answer: 1,
      analysis: "顺序执行需 5 × 100 = 500 个周期；流水执行需 k + (n-1) = 5 + 99 = 104 个周期。加速比 = 500 / 104 ≈ 4.8。段数越多、指令越多，加速比越接近 k。"
    },
    {
      id: "q-co-5", subject: "co", tag: "存储 · 主存扩展",
      q: "用 2K × 8 位的存储芯片组成 8K × 8 位的主存，需要芯片的数量和扩展方式为：",
      options: ["4 片，字扩展", "4 片，位扩展", "2 片，字扩展", "8 片，字位同时扩展"],
      answer: 0,
      analysis: "目标容量 8K×8，单片 2K×8：字数需扩展 8K/2K = 4 倍，位数已满足 8 位，所以需要 4 片并采用字扩展，用 2 位地址做片选译码。"
    },
    {
      id: "q-co-6", subject: "co", tag: "指令系统 · 寻址",
      q: "相对寻址方式下，操作数的有效地址 EA 等于：",
      options: [
        "形式地址 A",
        "(PC) + A",
        "(A)",
        "(Rn) + A"
      ],
      answer: 1,
      analysis: "相对寻址 EA = (PC) + A，其中 PC 是取指后已更新的程序计数器值，A 为带符号位移量。它便于程序浮动和实现循环、转移。立即寻址操作数就是 A；间接寻址 EA = (A)；变址寻址 EA = (Rn) + A。"
    },

    {
      id: "q-os-1", subject: "os", tag: "进程 · 状态转换",
      q: "下列进程状态转换中，不可能发生的是：",
      options: [
        "运行态 → 就绪态",
        "就绪态 → 运行态",
        "阻塞态 → 就绪态",
        "阻塞态 → 运行态"
      ],
      answer: 3,
      analysis: "阻塞态必须先等事件完成转入就绪态，再由调度程序选中才能进入运行态，不能直接运行。运行→就绪由时间片用完引起；就绪→运行由调度引起；阻塞→就绪由等待的事件发生引起。"
    },
    {
      id: "q-os-2", subject: "os", tag: "调度 · SJF",
      q: "三个进程 P1、P2、P3 的到达时间依次为 0、1、2，服务时间依次为 4、2、1。采用非抢占式短作业优先（SJF），平均周转时间为：",
      options: ["4.00", "4.33", "4.67", "5.00"],
      answer: 1,
      analysis: "0 时刻只有 P1，运行到 4；4 时刻 P2、P3 均已到达，选服务时间短的 P3 运行到 5；再运行 P2 到 7。周转时间：P1 = 4，P3 = 3，P2 = 6，平均 = 13/3 ≈ 4.33。"
    },
    {
      id: "q-os-3", subject: "os", tag: "同步 · 信号量初值",
      q: "有 n 个缓冲区的生产者-消费者问题中，若用信号量 empty、full、mutex 实现同步互斥，则三者的初值应为：",
      options: [
        "empty = 0，full = n，mutex = 1",
        "empty = n，full = 0，mutex = 1",
        "empty = n，full = 1，mutex = 0",
        "empty = 1，full = n，mutex = 1"
      ],
      answer: 1,
      analysis: "empty 表示空缓冲区数，初值为 n；full 表示已放产品数，初值为 0；mutex 保证缓冲区互斥访问，初值为 1。生产者先 P(empty) 再 P(mutex)，消费者先 P(full) 再 P(mutex)，V 的顺序相反，否则可能死锁。"
    },
    {
      id: "q-os-4", subject: "os", tag: "死锁 · 银行家算法",
      q: "关于系统安全状态与死锁的关系，下列说法正确的是：",
      options: [
        "系统处于不安全状态就一定会发生死锁",
        "系统处于安全状态也可能发生死锁",
        "系统处于不安全状态可能发生死锁",
        "安全状态与死锁无关"
      ],
      answer: 2,
      analysis: "安全状态一定能找到安全序列，按序列分配不会死锁；不安全状态表示不存在安全序列，可能死锁，但若进程实际推进顺序碰巧合适，也可能不死锁。因此「不安全」是可能死锁，而非必然死锁。"
    },
    {
      id: "q-os-5", subject: "os", tag: "虚拟内存 · 页面置换",
      q: "某进程分得 3 个页框，页面引用串为 1,2,3,4,1,2,5,1,2,3,4,5。采用 LRU 置换算法，缺页次数为：",
      options: ["9", "10", "11", "12"],
      answer: 1,
      analysis: "LRU 依次：1缺、2缺、3缺、4缺（淘汰1）、1缺（淘汰2）、2缺（淘汰3）、5缺（淘汰4）、1命中、2命中、3缺（淘汰5）、4缺（淘汰1）、5缺（淘汰2），共 10 次缺页。同一引用串下 FIFO 为 9 次，体现 Belady 异常。"
    },
    {
      id: "q-os-6", subject: "os", tag: "内存 · 地址转换",
      q: "某系统页面大小为 4KB，逻辑地址为 0x2A3F，则页号和页内偏移分别为：",
      options: [
        "页号 2，偏移 0xA3F",
        "页号 2，偏移 0x2A3",
        "页号 0xA，偏移 0x3F",
        "页号 10，偏移 0x2A3F"
      ],
      answer: 0,
      analysis: "4KB = 2^12，低 12 位为页内偏移。0x2A3F 的低 12 位是 0xA3F，高 4 位是 0x2，所以页号 = 2、偏移 = 0xA3F。页号 × 页大小 + 偏移 = 0x2000 + 0xA3F = 0x2A3F。"
    },

    {
      id: "q-net-1", subject: "net", tag: "性能 · 发送时延",
      q: "将 1000B 的数据以 1Mbps 的速率发送到链路上，发送时延为：",
      options: ["1ms", "8ms", "80ms", "800ms"],
      answer: 1,
      analysis: "发送时延 = 数据长度 / 发送速率 = (1000 × 8) bit / (1 × 10^6) bit/s = 8000 / 10^6 s = 8ms。注意单位换算：1B = 8bit，1Mbps = 10^6 bps。"
    },
    {
      id: "q-net-2", subject: "net", tag: "差错控制 · CRC",
      q: "若 CRC 的生成多项式为 G(x) = x³ + x + 1，则发送端需要附加的校验位位数为：",
      options: ["2", "3", "4", "5"],
      answer: 1,
      analysis: "CRC 校验位数等于生成多项式的最高次幂。G(x) = x³ + x + 1 最高次为 3，故校验位 3 位，对应二进制除数 1011（共 4 位）。计算时在数据后补 3 个 0，做模 2 除法，余数即为校验位。"
    },
    {
      id: "q-net-3", subject: "net", tag: "网络层 · 子网划分",
      q: "将 192.168.1.0/24 划分为 4 个大小相同的子网，每个子网可分配的主机地址数为：",
      options: ["30", "62", "126", "254"],
      answer: 1,
      analysis: "划分 4 个子网需借 2 位主机位，前缀变为 /26，主机位剩 6 位，可用地址 = 2^6 - 2 = 62。四个子网为 .0/26、.64/26、.128/26、.192/26。"
    },
    {
      id: "q-net-4", subject: "net", tag: "数据链路 · CSMA/CD",
      q: "某 CSMA/CD 网络电缆长 1km，信号传播速度为 2×10^8 m/s，则争用期为：",
      options: ["2.5μs", "5μs", "10μs", "20μs"],
      answer: 2,
      analysis: "单程传播时延 = 1000 / (2×10^8) = 5×10^-6 s = 5μs，争用期 = 2τ = 10μs。争用期是最小帧的发送时间，用于保证发送站在帧发送完之前能检测到冲突。"
    },
    {
      id: "q-net-5", subject: "net", tag: "传输层 · TCP 握手",
      q: "TCP 三次握手中，服务器发送的第二个报文段的标志位和序号正确描述是：",
      options: [
        "SYN = 1，ACK = 0",
        "SYN = 1，ACK = 1，seq = y，ack = x + 1",
        "SYN = 0，ACK = 1，seq = x + 1，ack = y + 1",
        "SYN = 1，ACK = 1，seq = x，ack = y"
      ],
      answer: 1,
      analysis: "第一次客户端发 SYN=1，seq=x；第二次服务器回 SYN=1、ACK=1，seq=y，ack=x+1，既同步自己的初始序号，又确认客户端；第三次客户端发 ACK=1，seq=x+1，ack=y+1。"
    },
    {
      id: "q-net-6", subject: "net", tag: "传输层 · 拥塞控制",
      q: "TCP 慢开始阶段，拥塞窗口 cwnd 的变化规律是：",
      options: [
        "每个 RTT 增加 1 个 MSS",
        "每个 RTT 翻倍，直到达到慢开始门限",
        "每个 RTT 减半",
        "保持不变直到超时"
      ],
      answer: 1,
      analysis: "慢开始阶段每收到一个确认 cwnd 加 1 个 MSS，一个 RTT 内确认数翻倍，因此 cwnd 按指数增长；达到 ssthresh 后转入拥塞避免，每个 RTT 只加 1 个 MSS（线性增长）。超时后 ssthresh = cwnd/2，cwnd 回到 1。"
    }
  ],

  comprehensive: [
    {
      id: "bc-ds-base-1", subject: "ds", tag: "综合 · 链表算法", score: "10 分",
      title: "一次遍历找单链表倒数第 k 个结点",
      q: "设有一个带头结点的单链表 L，请设计一个算法，在不改变链表结构、只遍历一次的前提下，找到链表中倒数第 k 个结点（k 为正整数且不超过表长）。要求：\n(1) 说明算法思路；\n(2) 写出关键操作步骤（可用文字或伪代码）；\n(3) 分析时间复杂度和空间复杂度。",
      analysis: [
        "定义两个指针 p 和 q，初始都指向第一个数据结点（head->next）。",
        "让 p 先向后移动 k 步；若移动过程中 p 变为空，说明 k 超过表长，返回失败。",
        "随后 p 和 q 同时向后移动，直到 p 为空。此时 q 所指结点就是倒数第 k 个结点。",
        "原理：p 与 q 之间始终相隔 k 个结点，p 到链尾时 q 恰好落在倒数第 k 个位置。",
        "整个过程只扫描一遍链表，时间复杂度 O(n)，只用了两个指针，空间复杂度 O(1)。"
      ],
      answer: "双指针法：p 先走 k 步，再与 q 同步后移，p 为空时 q 即答案。时间 O(n)，空间 O(1)。"
    },
    {
      id: "bc-net-base-1", subject: "net", tag: "综合 · 子网划分", score: "10 分",
      title: "192.168.10.0/24 划分为 5 个可用子网",
      q: "某公司分配到地址块 192.168.10.0/24，现需要划分为 5 个子网，每个子网至少容纳 25 台主机。请给出：\n(1) 应借几位主机位、子网掩码；\n(2) 前 5 个子网的网络地址与可用主机地址范围；\n(3) 若要把这 8 个子网重新聚合，聚合后的前缀是什么。",
      analysis: [
        "需要 5 个子网，2^2 = 4 不够，2^3 = 8 满足，因此借 3 位主机位，前缀变为 /27。",
        "主机位剩 5 位，每个子网可用地址 2^5 - 2 = 30 个，满足至少 25 台。",
        "子网掩码为 255.255.255.224，子网块大小为 32。",
        "前 5 个子网网络地址依次为 .0、.32、.64、.96、.128，广播地址为各块最后一个地址。",
        "例如 .0/27 可用范围 192.168.10.1 ~ 192.168.10.30，广播 .31；.32/27 可用 .33 ~ .62，广播 .63。",
        "8 个 /27 子网正好覆盖原 /24，重新聚合后前缀为 /24，即 192.168.10.0/24。"
      ],
      answer: "借 3 位，掩码 255.255.255.224（/27）；子网为 .0、.32、.64、.96、.128，每个可用 30 台；聚合后为 192.168.10.0/24。"
    }
  ]
};
