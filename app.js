/* ============================================
   地狱计划 - 应用逻辑
   四年高强度学习计划追踪器
   ============================================ */

// ========== 配置 ==========
const PLAN_START_DATE = '2026-07-11';
const STORAGE_KEY = 'hellplan_data';
const JOURNAL_KEY = 'hellplan_journals';

// ========== 每日铁律习惯 ==========
const DAILY_HABITS = [
  { id: 'wake',      time: '06:30',     title: '起床',                  icon: '⏰' },
  { id: 'exercise',  time: '07:00-08:00', title: '运动 + 早餐',         icon: '🏃' },
  { id: 'morning',   time: '08:00-12:00', title: '上午编码块（4小时）', icon: '💻' },
  { id: 'afternoon', time: '13:00-18:00', title: '下午编码+学习（5小时）', icon: '📚' },
  { id: 'evening',   time: '19:00-23:00', title: '晚上编码+看书（4小时）', icon: '🌙' },
  { id: 'leetcode',  time: '每日',       title: 'LeetCode 至少1题',     icon: '⚡' },
  { id: 'math',      time: '每日',       title: '数学学习（至少1小时）', icon: '📐' },
  { id: 'reading',   time: '每日',       title: '阅读（至少30分钟）',   icon: '📖' },
  { id: 'journal',   time: '23:00-23:30', title: '复盘 + 今日日记',     icon: '✍️' },
  { id: 'nosocial',  time: '全天',       title: '学习时间不碰社交媒体',  icon: '🚫' },
];

// ========== 阶段计划 ==========
const PHASES = [
  {
    id: 'phase1',
    title: 'Phase 1：C语言碾碎',
    icon: '⚔️',
    start: '2026-07-11',
    end: '2026-07-24',
    tasks: [
      '基础I/O、变量、运算符练习 ×10程序',
      '分支和循环练习 ×10程序',
      '数组+排序练习 ×5程序（冒泡、选择、插入、快排、归并）',
      '函数+递归练习 ×5程序（汉诺塔、八皇后、全排列）',
      '指针全系列（一级、二级、数组关系、函数指针）',
      'malloc/free 动态内存管理',
      '手写所有 str* 标准库函数',
      '结构体 + 链表（单向、双向、循环）',
      '文件读写操作',
      '🏆 终极考核：手写完整学生管理系统（不查资料）',
    ],
    milestones: [
      '每天至少写3个独立C程序',
      '两周内产出40+个程序',
      '对指针的恐惧彻底消失',
      '能不看资料写出链表全部操作',
    ],
    dailyEmphasis: '每天至少写3个程序，代码量是唯一标准',
  },
  {
    id: 'phase2',
    title: 'Phase 2：C工程化+数据结构入门',
    icon: '🔧',
    start: '2026-07-25',
    end: '2026-08-07',
    tasks: [
      '学 Makefile，多文件项目编译',
      '学 GDB 调试（禁止 printf 调试）',
      '用C手写：动态数组（自动扩容）',
      '用C手写：单向链表 + 双向链表',
      '用C手写：栈（数组+链表两种实现）',
      '用C手写：队列（普通+循环+双端）',
      '用C手写：二叉搜索树（全部操作）',
      '用C手写：堆（最大堆/最小堆+堆排序）',
      '用C手写：哈希表（拉链法+开放地址法）',
      'LeetCode 每日3道简单题（C语言）',
      '🏆 项目：命令行贪吃蛇',
    ],
    milestones: [
      'LeetCode刷到30题',
      '所有数据结构能裸写',
      'GDB调试熟练使用',
      'Makefile能自己写',
    ],
    dailyEmphasis: '每个数据结构都从零实现，不参考任何代码',
  },
  {
    id: 'phase3',
    title: 'Phase 3：Linux+系统基础+CSAPP',
    icon: '🐧',
    start: '2026-08-08',
    end: '2026-08-21',
    tasks: [
      '装WSL2或双系统，所有编程迁移到Linux',
      '学Vim或Emacs（能在纯终端开发）',
      '掌握：grep、sed、awk、管道、重定向',
      'Shell脚本编程基础',
      '🏆 项目：写一个Mini Shell（支持管道+重定向）',
      'CSAPP 第1章：计算机系统漫游（精读）',
      'CSAPP 第2章：信息的表示和处理（精读+习题）',
      'CSAPP 第3章：程序的机器级表示（精读+习题）',
      'CSAPP Data Lab（位操作实验）',
      'CSAPP Bomb Lab（逆向工程实验）',
    ],
    milestones: [
      '能在纯终端环境下开发',
      'Mini Shell能跑管道命令',
      'Data Lab全部通过',
      'Bomb Lab全部拆除',
    ],
    dailyEmphasis: '从IDE切换到终端，习惯Linux工作流',
  },
  {
    id: 'phase4',
    title: 'Phase 4：Python速通+工程化',
    icon: '🐍',
    start: '2026-08-22',
    end: '2026-09-12',
    tasks: [
      '用Python重写C语言时期所有项目',
      '用Python重写所有数据结构',
      '爬虫+数据清洗+可视化（requests+BS4+matplotlib）',
      'Flask+SQLite全栈应用（CRUD+认证+前端）',
      'asyncio异步编程：写TCP聊天室',
      'pytest单元测试：给所有项目写测试',
      'Git版本控制（真正会用，不是只会commit）',
      '🏆 项目：命令行待办事项工具（SQLite存储）',
    ],
    milestones: [
      'Python成为主力语言',
      '能从爬虫到部署完成全栈项目',
      '所有代码有测试覆盖',
      'GitHub提交记录连续',
    ],
    dailyEmphasis: 'Python追求产出速度，每天至少一个可运行的程序',
  },
  {
    id: 'phase5',
    title: 'Phase 5：ML初体验+数学启动',
    icon: '🧠',
    start: '2026-09-13',
    end: '2026-09-30',
    tasks: [
      'NumPy手写：线性回归（BGD/SGD/Mini-batch）',
      'NumPy手写：逻辑回归（二分类+交叉熵）',
      'NumPy手写：反向传播（标量版→向量版）',
      'NumPy手写：K-Means聚类',
      'PyTorch跑通CNN（MNIST，理解每个环节）',
      'MIT 18.06 线性代数（Strang）：前5讲+习题',
      'Harvard Stat 110 概率论：前5讲+习题',
      '每天2小时数学，雷打不动',
    ],
    milestones: [
      '能NumPy手写逻辑回归（不查资料）',
      '理解梯度下降的数学原理',
      '线性代数前5讲习题做完',
      '概率论前5讲习题做完',
    ],
    dailyEmphasis: '禁止sklearn，一切从NumPy开始；数学每天不可断',
  },
  {
    id: 'phase6',
    title: 'Phase 6（大二上）：数据结构深挖+CSAPP+数学+C++',
    icon: '🏛️',
    start: '2026-10-01',
    end: '2027-01-15',
    tasks: [
      '每章数据结构后做5道对应LeetCode中等题',
      '递归与回溯专题：10题',
      '二分查找10种变体专题',
      '滑动窗口专题：10题',
      '双指针专题：10题',
      '树的遍历专题（递归+非递归全手写）',
      '每周LeetCode周赛，雷打不动',
      'CSAPP 第4-8章精读+对应Lab',
      'CSAPP Architecture Lab',
      'CSAPP Cache Lab',
      'CSAPP Shell Lab（写完整Shell）',
      'CSAPP Malloc Lab（自己实现malloc！）',
      '线性代数：读完Strang教材+60%习题',
      '离散数学：每章全部奇数题',
      '开始看《具体数学》每天5页',
      'C++入门：OOP、模板、STL容器',
      '用C++重写所有LeetCode题',
    ],
    milestones: [
      'LeetCode刷到200题（50E+130M+20H）',
      'CSAPP四个核心Lab完成',
      '线性代数教材读完',
      'C++能用STL写题',
    ],
    dailyEmphasis: '三条线同时推进：数据结构+CSAPP+数学，缺一不可',
  },
  {
    id: 'phase7',
    title: 'Phase 7（大二寒假）：地狱集训——C+++OS+网络+算法',
    icon: '💀',
    start: '2027-01-16',
    end: '2027-02-28',
    tasks: [
      'C++ Primer速通（第7/9/10/12/13/15/16章）',
      '智能指针、移动语义、RAII',
      'C++多线程：std::thread/mutex/async',
      '🏆 项目：用C++写线程池',
      '🏆 项目：用C++写HTTP服务器（socket起步、不用框架）',
      'MIT 6.S081 (xv6) 教学视频全部看完',
      'xv6 Lab: util (Unix utilities)',
      'xv6 Lab: syscall (System calls)',
      'xv6 Lab: pgtbl (Page tables)',
      'xv6 Lab: traps',
      'xv6 Lab: lazy (Lazy allocation)',
      'xv6 Lab: cow (Copy-on-write fork)',
      'xv6 Lab: thread (Multithreading)',
      'xv6 Lab: lock (Parallelism/locking)',
      'xv6 Lab: fs (File system)',
      'xv6 Lab: mmap (Mmap)',
      'xv6 Lab: net (Network driver)',
      '《计算机网络：自顶向下》前5章',
      '用Python socket写TCP echo服务器',
      '用Python socket写简易HTTP代理',
      '算法基础：前缀和、差分、单调栈/队列、并查集、Trie',
      'Codeforces打5场虚拟赛',
    ],
    milestones: [
      'xv6全部11个lab完成',
      'C++ HTTP服务器能处理并发请求',
      '计算机网络前5章读完+笔记',
      'CF虚拟赛5场完成',
    ],
    dailyEmphasis: '每天14小时，寒假是拉开差距的最大窗口',
  },
  {
    id: 'phase8',
    title: 'Phase 8（大二下）：OS深入+数据库底层+ML数学+LeetCode冲刺',
    icon: '⚡',
    start: '2027-03-01',
    end: '2027-07-01',
    tasks: [
      '读Linux内核源码（进程调度+内存管理）',
      '写一个简单的Linux内核模块',
      'CMU 15-445 Bustub项目：前3个Lab',
      '用C写键值存储引擎（LSM-Tree或B+Tree）',
      '微积分复习：多元微积分、梯度、Hessian',
      '线性代数深入：矩阵求导、SVD应用',
      '《最优化方法》：凸优化、拉格朗日对偶、KKT条件',
      '《统计学习方法》（李航）：精读，每章推导手写',
      '🏆 项目：用C++/CUDA写微型深度学习框架',
      '实现自动微分（Autograd）',
      '实现Tensor操作',
      '实现CNN、RNN',
      '能训练MNIST',
      'LeetCode冲刺：学期结束刷到350题（困难50+）',
    ],
    milestones: [
      'LeetCode 350题达成',
      '微DL框架能训练MNIST',
      'Bustub Lab前3个完成',
      '《统计学习方法》精读完',
    ],
    dailyEmphasis: '这个学期决定你能不能突破"会用API"的层次',
  },
  {
    id: 'phase9',
    title: 'Phase 9（大二暑假）：编译器+ML系统+论文+Kaggle',
    icon: '🔥',
    start: '2027-07-02',
    end: '2027-09-30',
    tasks: [
      'Stanford CS143 / Coursera编译原理课',
      'Project：写Brainfuck到C的编译器',
      '🏆 Project：写一个简单的编程语言解释器',
      'MIT 6.824分布式系统前5节课',
      '实现Raft协议子集',
      '搭完整ML训练Pipeline（数据→训练→评估→部署）',
      '实现模型版本管理（类似MLflow简化版）',
      'FastAPI+Docker部署MNIST模型服务',
      '精读：AlexNet (2012)',
      '精读：VGG (2014)',
      '精读：ResNet (2016)',
      '精读：Attention Is All You Need (2017)',
      '精读：BERT (2019)',
      '每篇论文写详细笔记+博客',
      'Kaggle入门竞赛2-3个',
    ],
    milestones: [
      '编译器项目完成',
      '5篇经典论文精读+笔记',
      'ML训练Pipeline跑通',
      'Kaggle竞赛有成绩',
    ],
    dailyEmphasis: '从"写代码"到"读论文"的质变期',
  },
  {
    id: 'phase10',
    title: 'Phase 10（大三上）：深度学习全面进攻',
    icon: '🚀',
    start: '2027-10-01',
    end: '2028-01-20',
    tasks: [
      '李沐《动手学深度学习》全部跑完',
      '手写：MLP、CNN全系列（LeNet→ResNet→DenseNet）',
      '手写：RNN→GRU→LSTM→深层LSTM',
      '手写：Seq2Seq+Attention',
      '🏆 手写：Transformer（从零实现，最重要的项目）',
      'BERT微调实践',
      'GAN实现',
      '扩散模型基础版本',
      '每周2篇论文（1经典+1顶会），一年100篇',
      '选开源项目贡献（llama.cpp / vllm / transformers / tinygrad）',
      'LeetCode周赛每周打，目标Rating 2000+',
      'Codeforces冲Specialist (1400+)',
    ],
    milestones: [
      'Transformer从零实现完成',
      '论文阅读笔记50+篇',
      '开源项目第一个PR merged',
      'LeetCode 500题',
    ],
    dailyEmphasis: '锁定方向：大模型推理优化或多模态AI系统',
  },
  {
    id: 'phase11',
    title: 'Phase 11（大三寒假）：Transformer源码+系统设计',
    icon: '🎯',
    start: '2028-01-21',
    end: '2028-02-28',
    tasks: [
      '读懂HuggingFace Transformers库核心源码',
      '读懂FlashAttention论文+CUDA实现',
      '🏆 手写简化版Transformer推理引擎（C++/CUDA）',
      'CUDA编程基础',
      '写矩阵乘法CUDA kernel（naive→tiled→shared memory）',
      '对标cuBLAS性能差距分析',
      'System Design Interview学习',
      '设计：支持100万QPS的AI推理服务',
      '动手搭原型',
      '准备简历',
      '投递暑期实习（AI工程/MLOps/推理引擎）',
    ],
    milestones: [
      'CUDA版Transformer推理引擎跑通',
      '系统设计原型完成',
      '简历投递10+公司',
    ],
    dailyEmphasis: '工程能力的质变——从调包到造引擎',
  },
  {
    id: 'phase12',
    title: 'Phase 12（大三下）：产出爆发',
    icon: '💎',
    start: '2028-03-01',
    end: '2028-07-01',
    tasks: [
      '开源项目贡献冲刺：目标20个merged PR',
      'Kaggle竞赛冲击银牌',
      '发起自己的开源项目',
      '继续每周2篇论文+LeetCode周赛',
      '投暑期实习',
      '如果没找到实习：全力投入开源+Kaggle',
    ],
    milestones: [
      '开源项目20个PR',
      'Kaggle银牌',
      '自己的开源项目有Star',
      '一段实习经历',
    ],
    dailyEmphasis: '这一年决定简历的份量',
  },
  {
    id: 'phase13',
    title: 'Phase 13（大三暑假）：实习/项目冲刺',
    icon: '🏢',
    start: '2028-07-02',
    end: '2028-09-30',
    tasks: [
      '实习全力以赴（如果有）',
      '或参加开源之夏/GSoC',
      '或自研项目深挖',
      'LeetCode保持手感',
    ],
    milestones: [
      '实习评价优异 或',
      '开源之夏/GSoC完成 或',
      '自研项目有实质进展',
    ],
    dailyEmphasis: '实习是最好的简历',
  },
  {
    id: 'phase14',
    title: 'Phase 14（大四）：秋招+毕设',
    icon: '🏆',
    start: '2028-10-01',
    end: '2029-06-30',
    tasks: [
      '秋招投递',
      'LeetCode目标600+',
      'Codeforces Expert (1600+)',
      'GitHub项目持续维护',
      '技术博客整理：四年积累系统化',
      '毕业设计做到极致',
    ],
    milestones: [
      '拿到满意offer',
      'LeetCode 600+',
      '技术博客150+篇',
      'GitHub stars 500+',
    ],
    dailyEmphasis: '四年地狱的收割季',
  },
];

// ========== 提醒时间配置 ==========
const DEFAULT_REMINDERS = [
  { id: 'r1', time: '06:25', label: '起床提醒', enabled: true },
  { id: 'r2', time: '07:55', label: '上午编码开始', enabled: true },
  { id: 'r3', time: '12:55', label: '下午学习开始', enabled: true },
  { id: 'r4', time: '18:55', label: '晚上编码开始', enabled: true },
  { id: 'r5', time: '22:55', label: '复盘提醒', enabled: true },
  { id: 'r6', time: '23:25', label: '准备睡觉', enabled: true },
];

// ========== 应用状态 ==========
let state = {
  startDate: PLAN_START_DATE,
  completedTasks: {},    // { '2026-07-11': { 'wake': true, 'exercise': true, ... } }
  completedPhaseTasks: {}, // { 'phase1': { 'task_0': true, 'task_1': true, ... } }
  completedMilestones: {}, // { 'phase1': { 'ms_0': true, ... } }
  reminders: JSON.parse(JSON.stringify(DEFAULT_REMINDERS)),
  currentTab: 'tabToday',
};

// ========== 日期工具函数 ==========
// Format a Date object as local YYYY-MM-DD (NOT UTC!)
function fmtDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function todayStr() {
  return fmtDate(new Date());
}

function dateDiff(d1, d2) {
  return Math.floor((new Date(d1) - new Date(d2)) / 86400000);
}

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const weekdays = ['日','一','二','三','四','五','六'];
  return `${d.getMonth()+1}/${d.getDate()} 周${weekdays[d.getDay()]}`;
}

function getWeekRange(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const day = d.getDay();
  const monday = new Date(d);
  monday.setDate(d.getDate() - (day === 0 ? 6 : day - 1));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return {
    start: fmtDate(monday),
    end: fmtDate(sunday),
  };
}

function getCurrentPhase() {
  const today = todayStr();
  // Find the phase that contains today, or the next upcoming phase
  let active = null;
  let upcoming = null;
  for (const p of PHASES) {
    if (today >= p.start && today <= p.end) {
      active = p;
      break;
    }
    if (!upcoming && today < p.start) {
      upcoming = p;
    }
  }
  return active || upcoming || PHASES[PHASES.length - 1];
}

// ========== 存储 ==========
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Type-validate to prevent crashes from corrupted data
      state.completedTasks = (parsed.completedTasks && typeof parsed.completedTasks === 'object' && !Array.isArray(parsed.completedTasks))
        ? parsed.completedTasks : {};
      state.completedPhaseTasks = (parsed.completedPhaseTasks && typeof parsed.completedPhaseTasks === 'object' && !Array.isArray(parsed.completedPhaseTasks))
        ? parsed.completedPhaseTasks : {};
      state.completedMilestones = (parsed.completedMilestones && typeof parsed.completedMilestones === 'object' && !Array.isArray(parsed.completedMilestones))
        ? parsed.completedMilestones : {};
      state.startDate = (typeof parsed.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.startDate))
        ? parsed.startDate : PLAN_START_DATE;
      state.reminders = (Array.isArray(parsed.reminders) && parsed.reminders.length > 0)
        ? parsed.reminders : JSON.parse(JSON.stringify(DEFAULT_REMINDERS));
    }
  } catch (e) {
    console.error('Failed to load state, using defaults:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      completedTasks: state.completedTasks,
      completedPhaseTasks: state.completedPhaseTasks,
      completedMilestones: state.completedMilestones,
      startDate: state.startDate,
      reminders: state.reminders,
    }));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

function loadJournals() {
  try {
    const saved = localStorage.getItem(JOURNAL_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch (e) {
    return {};
  }
}

function saveJournal(dateStr, text) {
  try {
    const journals = loadJournals();
    journals[dateStr] = text;
    localStorage.setItem(JOURNAL_KEY, JSON.stringify(journals));
  } catch (e) {
    console.error('Failed to save journal:', e);
  }
}

// ========== 任务完成逻辑 ==========
function isHabitCompleted(habitId, dateStr) {
  return state.completedTasks[dateStr]?.[habitId] || false;
}

function toggleHabit(habitId, dateStr) {
  if (!state.completedTasks[dateStr]) {
    state.completedTasks[dateStr] = {};
  }
  state.completedTasks[dateStr][habitId] = !state.completedTasks[dateStr][habitId];
  saveState();
  renderToday();
  updateStreak();
}

function isPhaseTaskCompleted(phaseId, taskIndex) {
  return state.completedPhaseTasks[phaseId]?.[`task_${taskIndex}`] || false;
}

function togglePhaseTask(phaseId, taskIndex) {
  if (!state.completedPhaseTasks[phaseId]) {
    state.completedPhaseTasks[phaseId] = {};
  }
  state.completedPhaseTasks[phaseId][`task_${taskIndex}`] = !state.completedPhaseTasks[phaseId][`task_${taskIndex}`];
  saveState();
  renderToday();
  renderProgress();
}

function isMilestoneCompleted(phaseId, msIndex) {
  return state.completedMilestones[phaseId]?.[`ms_${msIndex}`] || false;
}

function toggleMilestone(phaseId, msIndex) {
  if (!state.completedMilestones[phaseId]) {
    state.completedMilestones[phaseId] = {};
  }
  state.completedMilestones[phaseId][`ms_${msIndex}`] = !state.completedMilestones[phaseId][`ms_${msIndex}`];
  saveState();
  renderToday();
  renderProgress();
}

// ========== 计算今日完成度 ==========
function calcTodayProgress() {
  const today = todayStr();
  const phase = getCurrentPhase();
  let total = DAILY_HABITS.length;
  let done = 0;

  DAILY_HABITS.forEach(h => {
    if (isHabitCompleted(h.id, today)) done++;
  });

  // Add phase tasks count
  if (phase && today >= phase.start && today <= phase.end) {
    total += phase.tasks.length;
    phase.tasks.forEach((_, i) => {
      if (isPhaseTaskCompleted(phase.id, i)) done++;
    });
    total += phase.milestones.length;
    phase.milestones.forEach((_, i) => {
      if (isMilestoneCompleted(phase.id, i)) done++;
    });
  }

  return { done, total, percent: total > 0 ? Math.round(done / total * 100) : 0 };
}

// ========== 计算连续打卡天数 ==========
// Today is always "in progress" — it never breaks a streak.
// Streak counts today if qualified, then continues from yesterday.
// Streak only breaks when a PAST day has insufficient completion.
function calcStreak() {
  let streak = 0;
  const today = new Date(todayStr() + 'T00:00:00');

  // Check today: count it if >=60%, otherwise skip and start from yesterday
  const todayDs = fmtDate(today);
  const todayData = state.completedTasks[todayDs];
  if (todayData) {
    const todayCompleted = DAILY_HABITS.filter(h => todayData[h.id]).length;
    if (todayCompleted >= Math.ceil(DAILY_HABITS.length * 0.6)) {
      streak = 1;  // today qualifies
    }
  }

  // Count backwards from yesterday — break on first miss
  for (let i = 1; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const ds = fmtDate(d);
    const dayData = state.completedTasks[ds];
    if (!dayData) break;

    const completed = DAILY_HABITS.filter(h => dayData[h.id]).length;
    if (completed >= Math.ceil(DAILY_HABITS.length * 0.6)) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

// Helper: calculate streak for a specific habit
// Same logic: today never breaks streak; only past days do
function calcHabitStreak(habitId) {
  let streak = 0;
  const today = new Date(todayStr() + 'T00:00:00');

  // Check today
  const todayDs = fmtDate(today);
  if (state.completedTasks[todayDs]?.[habitId]) {
    streak = 1;
  }

  // Count backwards from yesterday
  for (let i = 1; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const ds = fmtDate(d);
    if (state.completedTasks[ds]?.[habitId]) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

// ========== 渲染函数 ==========

// -- 今日 Tab --
function renderToday() {
  const today = todayStr();
  const phase = getCurrentPhase();
  const { done, total, percent } = calcTodayProgress();

  // Progress bar
  document.getElementById('todayProgressFill').style.width = percent + '%';
  document.getElementById('todayProgressText').textContent = percent + '%';

  // Phase title
  document.getElementById('phaseTitle').textContent = '🎯 ' + (phase ? phase.title : '当前阶段');
  if (phase) {
    document.getElementById('phaseDateRange').textContent =
      phase.start + ' → ' + phase.end;
  }

  // Daily habits
  const habitsEl = document.getElementById('dailyHabits');
  habitsEl.innerHTML = DAILY_HABITS.map(h => {
    const done = isHabitCompleted(h.id, today);
    return `
      <div class="task-item ${done ? 'completed' : ''}" onclick="toggleHabit('${h.id}','${today}')">
        <div class="task-check">${done ? '✓' : ''}</div>
        <div class="task-info">
          <div class="task-title">${h.icon} ${h.title}</div>
        </div>
        <div class="task-time">${h.time}</div>
      </div>`;
  }).join('');

  // Phase tasks
  const phaseTasksEl = document.getElementById('phaseTasks');
  if (phase && today >= phase.start && today <= phase.end) {
    phaseTasksEl.innerHTML = phase.tasks.map((t, i) => {
      const done = isPhaseTaskCompleted(phase.id, i);
      return `
        <div class="task-item ${done ? 'completed' : ''}" onclick="togglePhaseTask('${phase.id}',${i})">
          <div class="task-check">${done ? '✓' : ''}</div>
          <div class="task-info">
            <div class="task-title">${t}</div>
          </div>
        </div>`;
    }).join('');
    if (phase.dailyEmphasis) {
      phaseTasksEl.innerHTML += `
        <div style="margin-top:8px;padding:8px 12px;background:var(--accent-glow);border-radius:8px;font-size:12px;color:var(--accent);">
          ⚡ ${phase.dailyEmphasis}
        </div>`;
    }
  } else if (phase && today < phase.start) {
    phaseTasksEl.innerHTML = `
      <div style="padding:12px;text-align:center;color:var(--text-muted);font-size:13px;">
        ⏳ 距离此阶段还有 <strong>${dateDiff(phase.start, today)}</strong> 天<br>
        <span style="font-size:11px;">当前阶段任务将在 ${phase.start} 解锁</span>
      </div>`;
  } else {
    phaseTasksEl.innerHTML = '<div style="padding:12px;text-align:center;color:var(--text-muted);">暂无活跃阶段</div>';
  }

  // Milestones
  const msEl = document.getElementById('milestoneTasks');
  if (phase) {
    msEl.innerHTML = phase.milestones.map((m, i) => {
      const done = isMilestoneCompleted(phase.id, i);
      return `
        <div class="task-item ${done ? 'completed' : ''}" onclick="toggleMilestone('${phase.id}',${i})">
          <div class="task-check">${done ? '✓' : ''}</div>
          <div class="task-info">
            <div class="task-title">${m}</div>
          </div>
        </div>`;
    }).join('');
  }

  // Journal
  const journals = loadJournals();
  document.getElementById('dailyJournal').value = journals[today] || '';
}

// -- 周视图 --
var weekViewDate = todayStr();  // var required for inline onclick access

function renderWeek() {
  const { start, end } = getWeekRange(weekViewDate);
  document.getElementById('weekLabel').textContent = `${start} ~ ${end}`;

  const grid = document.getElementById('weekGrid');
  grid.innerHTML = '';

  const today = todayStr();
  let weekDone = 0;
  let weekTotal = 0;

  for (let i = 0; i < 7; i++) {
    const d = new Date(start + 'T00:00:00');
    d.setDate(d.getDate() + i);
    const ds = fmtDate(d);
    const dayData = state.completedTasks[ds];
    const completed = dayData ? DAILY_HABITS.filter(h => dayData[h.id]).length : 0;
    const pct = DAILY_HABITS.length > 0 ? completed / DAILY_HABITS.length : 0;

    weekDone += completed;
    weekTotal += DAILY_HABITS.length;

    let cls = 'day-cell';
    if (ds === today) cls += ' today';
    if (ds < today) cls += ' past';
    if (pct >= 0.8) cls += ' good';
    else if (ds < today && pct < 0.5) cls += ' bad';

    grid.innerHTML += `
      <div class="${cls}" onclick="weekViewDate='${ds}'; renderWeek();">
        <div class="day-label">${['一','二','三','四','五','六','日'][i]}</div>
        <div class="day-num">${d.getDate()}</div>
        ${pct > 0 ? `<div class="day-dot" style="background:${pct>=0.8?'var(--green)':pct>=0.5?'var(--yellow)':'var(--red)'}"></div>` : ''}
      </div>`;
  }

  // Week stats
  document.getElementById('weekStats').innerHTML = `
    <div class="stat-item">
      <div class="stat-val">${weekTotal > 0 ? Math.round(weekDone/weekTotal*100) : 0}%</div>
      <div class="stat-label">周完成率</div>
    </div>
    <div class="stat-item">
      <div class="stat-val">${weekDone}</div>
      <div class="stat-label">完成项</div>
    </div>
    <div class="stat-item">
      <div class="stat-val">${calcStreak()}</div>
      <div class="stat-label">连续天数</div>
    </div>`;
}

// -- 进度 Tab --
function renderProgress() {
  const today = todayStr();

  // Overall progress: count all completed items
  let totalTasks = 0;
  let doneTasks = 0;

  // Habit completions
  for (const [date, habits] of Object.entries(state.completedTasks)) {
    if (date >= state.startDate && date <= today) {
      totalTasks += DAILY_HABITS.length;
      doneTasks += DAILY_HABITS.filter(h => habits[h.id]).length;
    }
  }

  // Phase task completions
  PHASES.forEach(p => {
    totalTasks += p.tasks.length + p.milestones.length;
    p.tasks.forEach((_, i) => {
      if (isPhaseTaskCompleted(p.id, i)) doneTasks++;
    });
    p.milestones.forEach((_, i) => {
      if (isMilestoneCompleted(p.id, i)) doneTasks++;
    });
  });

  const overallPct = totalTasks > 0 ? Math.round(doneTasks / totalTasks * 100) : 0;

  // Ring progress
  const circumference = 326.73;
  const offset = circumference - (overallPct / 100) * circumference;
  document.getElementById('totalProgressRing').style.strokeDashoffset = offset;
  document.getElementById('totalProgressPercent').textContent = overallPct + '%';

  // Phase progress list
  const ppEl = document.getElementById('phaseProgressList');
  ppEl.innerHTML = PHASES.map(p => {
    const phaseDone = p.tasks.filter((_, i) => isPhaseTaskCompleted(p.id, i)).length +
                      p.milestones.filter((_, i) => isMilestoneCompleted(p.id, i)).length;
    const phaseTotal = p.tasks.length + p.milestones.length;
    const phasePct = phaseTotal > 0 ? Math.round(phaseDone / phaseTotal * 100) : 0;
    const isActive = today >= p.start && today <= p.end;
    const isPast = today > p.end;
    return `
      <div class="phase-progress-item" style="${isActive ? 'background:var(--accent-glow);border-radius:8px;padding:8px;' : ''}">
        <div class="phase-icon">${isPast ? '✅' : isActive ? '🔥' : '⏳'}</div>
        <div class="phase-info">
          <div class="phase-name">${p.title}</div>
          <div class="phase-date">${p.start} → ${p.end}</div>
        </div>
        <div class="phase-bar-wrap">
          <div class="phase-bar-fill" style="width:${phasePct}%"></div>
        </div>
        <span style="font-size:11px;color:var(--text-muted);min-width:28px;text-align:right;">${phasePct}%</span>
      </div>`;
  }).join('');

  // Habit stats
  const hsEl = document.getElementById('habitStats');
  const todayData = state.completedTasks[today] || {};
  hsEl.innerHTML = [
    { icon: '💻', label: '今日编码块', val: ['morning','afternoon','evening'].filter(id => todayData[id]).length + '/3' },
    { icon: '⚡', label: 'LeetCode连续', val: calcHabitStreak('leetcode') + '天' },
    { icon: '📐', label: '数学连续', val: calcHabitStreak('math') + '天' },
    { icon: '📖', label: '阅读连续', val: calcHabitStreak('reading') + '天' },
    { icon: '📝', label: '复盘连续', val: calcHabitStreak('journal') + '天' },
    { icon: '⏰', label: '早起连续', val: calcHabitStreak('wake') + '天' },
  ].map(h => `
    <div class="habit-stat-card">
      <div class="hs-icon">${h.icon}</div>
      <div class="hs-val">${h.val}</div>
      <div class="hs-label">${h.label}</div>
    </div>
  `).join('');
}

// -- 设置 Tab --
function renderSettings() {
  const rsEl = document.getElementById('reminderSettings');
  rsEl.innerHTML = state.reminders.map((r, i) => `
    <div class="setting-row">
      <div>
        <div class="setting-label">${r.label}</div>
        <div class="setting-desc">${r.time}</div>
      </div>
      <label class="toggle">
        <input type="checkbox" ${r.enabled ? 'checked' : ''} onchange="toggleReminder(${i})">
        <span class="slider"></span>
      </label>
    </div>
  `).join('');

  document.getElementById('startDateInput').value = state.startDate;
}

function toggleReminder(index) {
  state.reminders[index].enabled = !state.reminders[index].enabled;
  saveState();
  scheduleReminders();
}

// ========== Streak ==========
function updateStreak() {
  const streak = calcStreak();
  document.getElementById('streakBadge').textContent = `🔥 ${streak}天`;
  document.getElementById('streakBadge').style.display = streak > 0 ? 'inline' : 'none';
}

// ========== 日期显示 ==========
function updateDateDisplay() {
  document.getElementById('dateDisplay').textContent = formatDate(todayStr());
}

// ========== 提醒通知 ==========
let reminderTimers = [];

function scheduleReminders() {
  // Clear existing timers
  reminderTimers.forEach(t => clearTimeout(t));
  reminderTimers = [];

  if (!('Notification' in window)) return;

  state.reminders.forEach(r => {
    if (!r.enabled) return;

    const [h, m] = r.time.split(':').map(Number);
    const now = new Date();
    const target = new Date(now);
    target.setHours(h, m, 0, 0);

    // If already past, schedule for tomorrow
    if (target <= now) {
      target.setDate(target.getDate() + 1);
    }

    const delay = target - now;
    const timer = setTimeout(() => {
      showNotification(r.label, '🔥 地狱计划 — 今天不拼命，明天就拼命后悔');
      // Re-schedule for next day
      scheduleReminders();
    }, delay);

    reminderTimers.push(timer);
  });
}

function showNotification(title, body) {
  if (Notification.permission === 'granted') {
    navigator.serviceWorker.ready.then(reg => {
      reg.showNotification(title, {
        body,
        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🔥</text></svg>',
        badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">🔥</text></svg>',
        vibrate: [200, 100, 200],
        tag: 'hellplan-reminder',
        requireInteraction: true,
      });
    });
  }
}

function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().then(perm => {
      if (perm === 'granted') {
        scheduleReminders();
      }
    });
  } else if (Notification.permission === 'granted') {
    scheduleReminders();
  }
}

// ========== Tab 切换 ==========
function switchTab(tabId) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');
  document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
  state.currentTab = tabId;

  if (tabId === 'tabToday') renderToday();
  if (tabId === 'tabWeek') renderWeek();
  if (tabId === 'tabProgress') renderProgress();
  if (tabId === 'tabSettings') renderSettings();
}

// ========== 事件绑定 ==========
function bindEvents() {
  // Bottom nav
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Week navigation
  document.getElementById('prevWeekBtn').addEventListener('click', () => {
    const d = new Date(weekViewDate + 'T00:00:00');
    d.setDate(d.getDate() - 7);
    weekViewDate = fmtDate(d);
    renderWeek();
  });

  document.getElementById('nextWeekBtn').addEventListener('click', () => {
    const d = new Date(weekViewDate + 'T00:00:00');
    d.setDate(d.getDate() + 7);
    weekViewDate = fmtDate(d);
    renderWeek();
  });

  // Save journal
  document.getElementById('saveJournalBtn').addEventListener('click', () => {
    const text = document.getElementById('dailyJournal').value;
    saveJournal(todayStr(), text);
    // Mark journal habit as done
    if (!state.completedTasks[todayStr()]) state.completedTasks[todayStr()] = {};
    state.completedTasks[todayStr()].journal = true;
    saveState();
    renderToday();
    updateStreak();

    // Flash feedback
    const btn = document.getElementById('saveJournalBtn');
    btn.textContent = '✓ 已保存';
    btn.style.background = 'var(--green)';
    btn.style.borderColor = 'var(--green)';
    setTimeout(() => {
      btn.textContent = '保存复盘';
      btn.style.background = 'var(--accent)';
      btn.style.borderColor = 'var(--accent)';
    }, 1500);
  });

  // Update start date
  document.getElementById('updateStartDateBtn').addEventListener('click', () => {
    const newDate = document.getElementById('startDateInput').value;
    if (newDate) {
      if (confirm('修改起始日期不会清除已有进度。确定修改吗？')) {
        state.startDate = newDate;
        saveState();
        renderAll();
      }
    }
  });

  // Export data
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const data = {
      state,
      journals: loadJournals(),
      exportDate: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hellplan-backup-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  // Reset data
  document.getElementById('resetDataBtn').addEventListener('click', () => {
    if (confirm('⚠️ 确定要重置所有进度吗？此操作不可撤销！')) {
      if (confirm('再次确认：真的要清除所有四年的学习记录吗？')) {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(JOURNAL_KEY);
        state.completedTasks = {};
        state.completedPhaseTasks = {};
        state.completedMilestones = {};
        state.startDate = PLAN_START_DATE;
        state.reminders = JSON.parse(JSON.stringify(DEFAULT_REMINDERS));
        saveState();
        renderAll();
      }
    }
  });

  // Request notification permission on first interaction
  document.addEventListener('click', function askOnce() {
    requestNotificationPermission();
    document.removeEventListener('click', askOnce);
  }, { once: true });
}

// ========== 全局渲染 ==========
function renderAll() {
  updateDateDisplay();
  updateStreak();
  renderToday();
  renderWeek();
  renderProgress();
  renderSettings();
}

// ========== 注册 Service Worker ==========
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(reg => {
        console.log('Service Worker registered:', reg.scope);
      })
      .catch(err => {
        console.log('Service Worker registration failed:', err);
      });
  }
}

// ========== 初始化 ==========
function init() {
  loadState();
  registerSW();
  bindEvents();
  renderAll();
  scheduleReminders();

  // Auto-refresh at midnight
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const msToMidnight = midnight - now;
  setTimeout(() => {
    renderAll();
    scheduleReminders();
    // Then refresh every hour
    setInterval(() => {
      renderAll();
    }, 3600000);
  }, msToMidnight);

  // Initial notification permission request (will be triggered by user gesture)
  setTimeout(() => requestNotificationPermission(), 3000);
}

// ========== PWA 安装 ==========
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent the default mini-infobar
  e.preventDefault();
  // Stash the event so it can be triggered later
  deferredPrompt = e;
  // Show the install card
  const card = document.getElementById('installCard');
  if (card) card.style.display = 'block';
});

document.addEventListener('DOMContentLoaded', () => {
  const installBtn = document.getElementById('installAppBtn');
  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) {
        alert('安装功能需要 Chrome 浏览器。\n\n请用 Chrome 打开，然后点右上角 ⋮ → 添加到主屏幕');
        return;
      }
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        document.getElementById('installCard').style.display = 'none';
      }
      deferredPrompt = null;
    });
  }

  // Also show install card if already installed (hide it)
  if (window.matchMedia('(display-mode: standalone)').matches) {
    const card = document.getElementById('installCard');
    if (card) card.style.display = 'none';
  }
});
window.toggleHabit = toggleHabit;
window.togglePhaseTask = togglePhaseTask;
window.toggleMilestone = toggleMilestone;
window.toggleReminder = toggleReminder;
window.renderWeek = renderWeek;

// ===== 启动 =====
document.addEventListener('DOMContentLoaded', init);
