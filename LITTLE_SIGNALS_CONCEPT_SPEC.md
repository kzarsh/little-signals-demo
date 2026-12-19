# Little Signals — 产品概念与交互设计说明书（Concept & Design Spec）

> **副标题**：A Low-Burden Mobile Reflection Tool for Caregivers to Explore Ambiguous Early Communication Cues  
> **适用目标**：研究生申请作品集（HCI / Learning Sciences / EdTech / Interaction Design）核心项目概念定义 & Web Demo 开发蓝图  
> **版本基线**：严格对齐申请文书第 6、7、9 段三阶段叙事（v1 初版 → v2 家长实测改版 → v3 读研 AI 构想）

---

## 1. 核心定位与原则性校验

### 1.1 一句话定义
**Little Signals** 是一款面向语言发育迟缓 / 早期干预阶段儿童（1.5–4 岁）家长的轻量级移动端反思工具。它不做临床诊断，也不提供“标准答案”，而是帮助疲惫的家长在 **30 秒内** 回看一次日常微互动（One Exchange），通过**并排探索多种沟通意图假设**与**干预老师共创的温和回应范例**，逐步练就读懂孩子自发沟通信号的敏锐度。

### 1.2 三层聚焦切口（优先级：1 ＞ 3 ＞ 2）
1. **核心大脑（切法 1）— 模糊非语言信号的「沟通意图多解读」**  
   聚焦孩子日常发出的细微、易被误解的非语言信号（移开/拉动家长的手、反复开柜门、短暂停顿或发声），以通俗语言并排呈现多种可能解读，并轻量化关联临床沟通意图分类。
2. **行动与评估闭环（切法 3）— 家长「O.W.L. 等待与顺应回应」**  
   选中一种假设后，提供低压力的干预老师回应范例（停顿等待、模仿声音、轮流互动），记录孩子在现实中的后续反应；同时作为读研阶段评估“脱离 AI 后家长日常回应度是否提升”的核心观察维度。
3. **场景边界（切法 2）— 三大高频日常微场景**  
   严格限定在 **进餐（Meals）、玩耍（Play）、亲子共读（Shared Reading）** 三个真实生活场景，保持研究变量可控、案例库聚焦。

### 1.3 与三段英文文书的严格对齐及 3 条设计护栏

| 文书段落 | 核心原文要素 | 产品落地映射 | 必须守住的设计护栏 |
| :--- | :--- | :--- | :--- |
| **第 6 段（v1 初版）** | 知情同意上传短视频、标记困惑瞬间、三问引导、干预老师范例（停顿/模仿声音）、进餐/玩耍/共读匿名案例库 | 完整保留知情同意流、困惑打点、原汁原味三问、老师范例与三场景匿名故事库 | **护栏 1（去学术腔）**：所有给家长看的主文案用温暖大白话，临床专业框架仅作角落轻标签，避免像冰冷的医院量表 |
| **第 7 段（v2 实测改版）** | 劳累后不想看长视频 → 收窄为单次互动（One Exchange）+ 语音笔记；家长解读分歧 → 并排展示多种解读 + 选一种试探并记录反应（开柜门案例） | 默认主界面即为 **v2 实测改版**，以“开柜门”为头号可交互案例，强调 30 秒语音轻记录与并排假设卡片 | **护栏 2（无压力回应）**：切法 3 不做机械倒计时或打分考核，而是柔和融入老师范例与家长自主反思 |
| **第 9 段（v3 读研构想）** | AI 辅助视频分析捕捉微线索 + AI 无法获知家庭隐性记忆（移开手 vs. 昨晚打喷嚏）→ AI 主动反问 `What happened earlier?` + 脱离 AI 后的回应度评估 | 设立独立标注的 **Master's Vision (v3 · AI Preview)** 模式，清晰区分“已做原型”与“读研构想” | **护栏 3（时间线不打架）**：v2 主界面零 AI 介入，v3 明确标注为未来研究构想预览，与文书过去时/将来时严丝合缝 |

---

## 2. 权威英文理论底座与界面字段映射

每一处产品设计都直接锚定自闭症早期沟通干预领域的 4 本英文经典著作（用于作品集理论章节与面试答辩）：

| 理论出处（英文权威著作） | 核心概念 | 在 Little Signals 界面中的具体落点 |
| :--- | :--- | :--- |
| ***More Than Words*** (Fern Sussman, The Hanen Centre) | 3 大沟通意图（Behavior Regulation / Social Interaction / Joint Attention）；Requester 阶段（拉/推手）；**O.W.L.**（Observe, Wait, Listen） | **并排解读卡片的底层分类**（要求 / 社交轮流 / 共享注意）；干预老师范例中的“停顿等待与观察” |
| ***An Early Start for Your Child with Autism*** (Rogers, Dawson & Vismara, ESDM) | 共享注意三角（Joint Attention Triangle）；来回轮流互动（Back-and-Forth Turn-Taking） | “开柜门”案例中的回应范例：**轮流开一次门，停顿看孩子是否接续游戏** |
| ***The SCERTS Model*** & ***Uniquely Human*** (Barry Prizant & Amy Wetherby) | 行为即沟通（Behavior as Communication）；情绪/感官调节（Emotional Regulation）；交互支持（Transactional Supports） | 并排卡片中的第 3 视角：**“也许他在通过重复动作安抚自己/调节感官”**；产品定位为改变家长的回应方式而非强迫孩子顺从 |
| ***Project ImPACT*** (Brooke Ingersoll & Anna Dvortcsak) | 从无意识行为（Pre-intentional）向有意识沟通（Intentional）过渡；跟随孩子焦点与模仿 | 干预老师范例中的**模仿孩子发声（Imitating a sound）**与顺应孩子当前兴趣 |

---

## 3. 信息架构与逐页交互说明书

### 3.1 全局结构：双模式顶部切换 + 移动端手机画框

Web Demo 采用**居中手机原型框 + 左侧轻量研究导览面板**（方便招生官/评审在电脑浏览器里打开时，一边像真手机一样点按操作，一边随时看到每个设计背后的文书对应与理论出处；也可一键全屏纯手机视图用于录屏/截图）：

- **模式 A：`Current Prototype (v2)`（默认）** — 完整呈现第 6–7 段已实测迭代的移动端原型，包含 4 个底部 Tab：
  1. `Moments`（我的微片段）
  2. `Capture`（30 秒记录）
  3. `Explore`（并排解读实验室 — 核心亮点页）
  4. `Stories`（匿名家庭案例库）
- **模式 B：`Master's Vision (v3 · AI Preview)`** — 独立演示第 9 段读研阶段的 AI 协同分析构想与“脱离 AI 后”的研究评估视图。

---

### 3.2 v2 核心页面逐页规格

#### 页面 1：`Moments`（单次互动微片段流）
- **设计意图**：体现从“完整长视频”收窄为 **One Exchange（单次互动）** 的减负改版。
- **页面内容**：
  - 顶部温和问候与当前已沉淀的家庭信号数（无打卡连胜压力）。
  - 3 个可直接点击进入的预置微片段卡片（对应三场景）：
    1. **Play · Cupboard Door（开柜门，12s）** — *核心主案例*，状态：`Exploring 3 interpretations`
    2. **Meals · Pushing the Cup Away（吃饭推开水杯，9s）** — 状态：`Tried pausing · Logged response`
    3. **Shared Reading · Tapping the Page（共读反复拍打书页，11s）** — 状态：`New voice note`
  - 每张卡片展示：12 秒缩略动效帧、困惑打点标记、家长语音笔记转写节选、当前试探状态。

#### 页面 2：`Capture`（低负担 30 秒记录流）
- **设计意图**：完整落地第 6 段（知情同意 + 标记困惑瞬间 + 三问引导）与第 7 段（单次片段 + 语音笔记）。
- **交互步骤（单页流式，无复杂表单）**：
  1. **Consent Banner（知情同意条）**：清晰声明视频仅本地/家庭可见，分享至案例库前会彻底匿名化（去脸、去声纹、去姓名）。
  2. **Trim to One Exchange（裁切为单次互动）**：模拟视频播放条，支持拖动起止点锁在 5–15 秒，并点击 `Mark puzzling moment` 在时间轴打下暖色标记点。
  3. **Voice Note First（语音笔记优先）**：醒目的麦克风按住/点击录制按钮（Demo 内支持真实浏览器录音或一键填充示例语音转写），照顾晚上精疲力竭的家长。
  4. **Three Guiding Questions（原汁原味三问轻引导，折叠/轻触展开）**：
     - *What happened just before the gesture?*
     - *How did you respond?*
     - *What did your child do next?*

#### 页面 3：`Explore`（核心差异化页：并排多解读 + 干预老师范例 + 现实试探记录）
- **设计意图**：全产品最具辨识度的核心界面，解决第 7 段“家长对同一手势解读产生分歧”的深层痛点。
- **以「Cupboard Door（反复开关柜门）」为例的完整交互**：
  1. **顶部微片段播放器（12s 循环）**：带视觉化的时间轴与困惑点高亮（`0:05 Puzzling moment: Repeatedly opening cupboard`），下方附家长语音笔记气泡。
  2. **核心区：Side-by-Side Interpretations（并排多解读对比卡）**  
     横向并排可切换/对比 3 张卡片（主文案大白话 + 角落轻理论标签）：
     - **卡片 A**：*"He wants something inside the cupboard"*  
       轻标签：`Requesting · Behavior Regulation (Hanen)`  
       说明：也许他注意到里面的碗或零食，但还不知道怎么用语言或指物要。
     - **卡片 B（默认高亮推荐探索）**：*"He's inviting you into a turn-taking game"*  
       轻标签：`Social Interaction · Turn-taking (ESDM)`  
       说明：他可能很喜欢“开—关”的节奏，想看你接不接招。
     - **卡片 C**：*"He's enjoying the sound and rhythm to self-regulate"*  
       轻标签：`Emotional & Sensory Regulation (SCERTS)`  
       说明：重复开关的声响和触感可能让他觉得安心、有掌控感。
  3. **干预老师共创回应范例（Teacher-Co-Designed Responses）**：  
     随选中卡片动态切换对应的温和试探建议（不强迫、低门槛）：
     - 选卡片 B 时显示：**"Open the cupboard door once in turn, smile, then pause and wait to see whether he continues the game."**（原汁原味呼应第 7 段！）
     - 其他范例含：**Pausing quietly for a few seconds (O.W.L.)**、**Imitating the sound he makes**。
  4. **行动闭环：Choose to Explore & Log Response**：
     - 点击 `Try this next time` 锁定当前假设；
     - 回到现实互动后，点选/语音记录孩子的反应：
       - `He continued the game!`（他接住了轮流游戏）
       - `He showed a different signal`（他发出了别的信号）
       - `He moved away / lost interest`（他走开了）
     - 记录完成后自动沉淀进该孩子的个人沟通档案。

#### 页面 4：`Stories`（匿名家庭案例库）
- **设计意图**：还原第 6 段“让家长看到其他家庭在进餐、玩耍、共读中如何应对类似困惑”。
- **交互内容**：
  - 顶部三场景胶囊筛选：`All` / `Meals` / `Play` / `Shared Reading`
  - 4–6 条真实感极强的匿名化微故事卡片，统一采用 4 步结构：
    - **The Moment**（困惑手势）
    - **What We First Thought vs. Another Lens**（原本以为 vs. 另一种解读）
    - **What We Tried**（借鉴干预老师试了什么，如停顿、模仿声音）
    - **What Happened Next**（孩子让人惊喜的小反应）

---

### 3.3 v3 读研构想专区规格：`Master's Vision (v3 · AI Preview)`

顶部明确标注蓝色/鼠尾草色徽章：**`Research Concept · Proposed Master's Project`**，分上下两个模块：

1. **交互演示：AI Co-Reflection（以第 9 段「移开我的手 + 昨晚打喷嚏」为唯一核心案例）**
   - **Step 1（AI 视觉捕捉 + 诚实承认盲区）**：视频模拟时间轴标出 AI 检测到的微线索（`0:03 Child gently moves parent's hand away`、`0:04 Brief eye shift`），同时弹出醒目的 **Context Gap 提示**：“*A camera can see the hand movement, but it doesn't know what happened before this clip.*”
   - **Step 2（AI 主动温和反问）**：AI 不直接下结论，而是弹出一个语音提问卡片：**“What happened earlier?”**
   - **Step 3（家长补充家庭隐性记忆 → 刷新解读）**：用户点击预设语音回复（或自由输入）：*"Last night I sneezed loudly right near this toy, and he laughed / got startled."* → AI 立即结合画面线索与这条家庭记忆，重新生成更贴切的并排解读与回应建议。
2. **研究评估预览：Evaluating Responsiveness Without AI（脱 AI 评估构想）**
   - 用简洁的可视化趋势图/反思卡片展示读研阶段拟验证的核心问题：**使用数周后，在没有 AI 辅助的日常互动中，家长对孩子自发沟通信号的捕捉率与顺应回应（如停顿等待、跟随焦点）是否持久提升？**

---

## 4. 视觉风格与体验定调（Calm Care / Editorial Warmth）

- **气质关键词**：温暖、不评判、低疲惫感、有学术克制感（绝不做医疗器械风，也不做花哨的儿童早教卡通风）。
- **配色方案**：
  - 主背景：暖纸白 `#FAF7F2`（缓解夜间育儿后的视觉疲劳）
  - 卡片底色：纯柔白 `#FFFFFF` + 极淡暖灰边框 `#EAE4DC`
  - 主强调色：温和鼠尾草绿 `#3F6A58`（平静、信任、成长）
  - 辅助强调色：暖陶土橙 `#C86D4B`（用于标记 Puzzling Moment 与语音录制）
  - 理论轻标签色：浅雾蓝 `#EEF3F6` / 深灰蓝字 `#4A6274`
- **字体**：标题用温润人文衬线体（如 *Fraunces* 或 *Newsreader*），正文与 UI 用清晰无衬线体（*Plus Jakarta Sans* / *Inter*），保证在英文作品集截图里极度高级。

---

## 5. 开工前待确认的 4 个小决策

1. **界面语言**：推荐 **纯英文界面**（直接匹配你的英文申请文书，截图可直接进作品集），还是需要 **中英双语一键切换**？
2. **桌面端呈现方式**：推荐 **“左侧研究导览说明 + 右侧可交互手机画框”**（评审在电脑打开体验最好，且支持一键切纯手机视图），可以吗？
3. **视频播放区域的表现形式**：在没有真实孩子隐私视频的前提下，用 **精致的 SVG 动态分镜动画 + 可拖动真实时间轴 + 困惑点标记** 来模拟“开柜门（12s）”和“移开手（10s）”两段微片段，既保护儿童隐私，又可完整交互，你觉得怎么样？
4. **文档复用**：Demo 做完后，是否需要我同步把这份概念说明书改写成一篇可直接放进作品集网页/PDF 的 **英文 Case Study 文稿**？
