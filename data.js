window.LS_DATA = {
  ui: {
    en: {
      brandSub: "Parent-Mediated Early Communication Reflection",
      modeV2: "Current Prototype (v2)",
      modeV3: "Master's Vision (v3 · AI)",
      focusPhone: "Phone Only",
      exitFocus: "Show Guide",
      apiLabBtn: "VLM API Test",
      navMoments: "Moments",
      navCapture: "Capture",
      navExplore: "Explore",
      navStories: "Stories",
      navV3: "v3 AI",
      // Left companion panel
      companionV2Kicker: "Implemented Prototype · Essay Para 6 & 7",
      companionV2Title: "Little Signals (v2): Low-Burden Reflection Without AI",
      companionV2Desc: "After testing with parents, few wanted to review a full recording after a long day, and parents often disagreed on what the same gesture meant. v2 narrows review to one exchange (10–15s) with voice notes and places multiple plain-language interpretations side by side.",
      companionV2Quote: "“In the cupboard example, a parent might open the door in turn and wait to see whether the child continued the game.”",
      companionV3Kicker: "Proposed Master's Project · Essay Para 9",
      companionV3Title: "v3 Vision: AI Cue Detection + Asking for Family Context",
      companionV3Desc: "A camera can detect subtle cues like a child moving a parent's hand, but it cannot see private family history (like a sneeze from the night before). In v3, AI surfaces visual cues, admits its blind spot, asks “What happened earlier?”, and evaluates whether caregivers grow more responsive even without AI.",
      companionV3Quote: "“A camera could have captured my son moving my hand, but it would have missed the sneeze from the night before. AI could ask, ‘What happened earlier?’”",
      theoryHeading: "Clinical Frameworks Mapped to UI",
      walkthroughHeading: "Quick Guided Walkthrough (Click to Jump)",
      walkSteps: [
        { tab: "moments", mode: "v2", text: "Browse 10–15s One-Exchange clips across Play, Meals, and Shared Reading." },
        { tab: "capture", mode: "v2", text: "Trim a short clip, mark the puzzling moment, record a 30s voice note & answer 3 guiding questions." },
        { tab: "explore", mode: "v2", text: "Compare 3 side-by-side interpretations (Cupboard Door), view O.W.L. teacher strategies, and log your child's response." },
        { tab: "stories", mode: "v2", text: "Explore anonymized family stories filtered by Meals, Play, and Shared Reading." },
        { tab: "v3", mode: "v3", text: "Switch to v3 Master's Vision: see AI cue detection overlays, reply to “What happened earlier?”, and view no-AI evaluation." }
      ],
      theories: [
        { title: "More Than Words (Hanen)", desc: "3 communicative functions (Requesting, Social Interaction, Joint Attention) + O.W.L. (Observe, Wait, Listen)." },
        { title: "ESDM (Rogers & Dawson)", desc: "Embedding Joint Attention & Back-and-Forth Turn-Taking into daily routines." },
        { title: "SCERTS & Uniquely Human", desc: "Behavior as communication (sensory/emotional regulation) & Transactional Supports." },
        { title: "Project ImPACT", desc: "Moving from pre-intentional to intentional communication via imitation & following the child's lead." }
      ],
      // Moments screen
      momentsTitle: "Your One-Exchange Moments",
      momentsSub: "Short everyday clips · zero streak pressure",
      newMomentBtn: "+ Capture a New 15s Exchange",
      // Capture screen
      captureTitle: "Capture One Exchange",
      captureSub: "30-second low-burden reflection",
      consentLabel: "Family-only consent: Stored privately on device; fully anonymized before any community story sharing.",
      uploadVideoBtn: "Upload local clip (optional)",
      markMomentBtn: "★ Mark puzzling moment",
      trimmedLabel: "Trimmed exchange",
      startLabel: "Start (s)",
      endLabel: "End (s)",
      voiceHeading: "Voice Note (No typing needed)",
      voiceRecStart: "Tap mic to record",
      voiceRecStop: "Recording… tap to stop",
      voiceSampleBtn: "Fill sample voice note",
      voicePlaceholder: "Speak or edit what felt puzzling about this moment…",
      qHeading: "3 Guiding Questions (Para 6)",
      q1Label: "1. What happened just before the gesture?",
      q2Label: "2. How did you respond?",
      q3Label: "3. What did your child do next?",
      saveExploreBtn: "Save & Explore Side-by-Side →",
      // Explore screen
      exploreTitle: "Explore Interpretations",
      exploreBadge: "Side by Side",
      explorePrompt: "What might this gesture mean? Tap a lens to compare:",
      teacherHeading: "Intervention Teacher Suggestion",
      teacherBadge: "O.W.L. · Gentle Try",
      logHeading: "After trying this in real life, how did your child respond?",
      outcomes: [
        { id: "continued", label: "He smiled / continued the interaction!" },
        { id: "different", label: "He showed a different signal" },
        { id: "away", label: "He walked away / not interested right now" }
      ],
      loggedTag: "Logged",
      relatedStoryHeading: "Related Anonymized Story",
      openStoriesBtn: "Read in Stories Library →",
      // Stories screen
      storiesTitle: "Anonymized Stories",
      storiesSub: "How other families explored puzzling moments",
      filterAll: "All",
      filterMeals: "Meals",
      filterPlay: "Play",
      filterReading: "Shared Reading",
      storyFirstThought: "First thought:",
      storyAnotherLens: "Another lens:",
      storyTried: "What we tried:",
      storyNext: "What happened next:",
      privacyFooter: "No faces, names, or audio clips are ever shared. Every story is reviewed for privacy & empathy.",
      // v3 screen
      v3Title: "AI Co-Reflection",
      v3Sub: "Master's Research Preview · v3",
      v3Badge: "Proposed AI",
      cvToggleOn: "Hide CV Boxes",
      cvToggleOff: "Show CV Boxes",
      cvStatus: "AI detected 2 subtle cues · 0.8s pause",
      cvBlindSpot: "⚠ Context missing",
      aiPromptKicker: "AI Context Prompt · Camera Blind Spot",
      aiPromptQuestion: "“What happened earlier?”",
      aiPromptDesc: "I noticed him gently moving your hand away at 0:03 and glancing aside, but a camera cannot see what happened before this clip. Was there a recent memory linked to this toy?",
      v3SampleVoiceBtn: "Use Sneeze Memory (Essay Example)",
      v3ContextPlaceholder: "Speak or type family context the camera missed…",
      v3UpdateBtn: "Update Interpretations With My Context",
      v3UpdatedTitle: "Co-Created Hypotheses (Video + Your Family Memory)",
      v3EvalTitle: "Proposed Master's Evaluation: Responsiveness Without AI",
      v3EvalDesc: "Measuring whether caregivers sustain higher spontaneous responsiveness & O.W.L. wait-time after AI scaffolding is removed.",
      // API Modal
      apiTitle: "Real Multimodal VLM Test (Optional)",
      apiDesc: "By default, this demo runs offline with zero cost so reviewers can click through smoothly. To test real 15s video analysis locally with your own key (saved only in your browser localStorage), choose a compliant VLM provider below:",
      apiProviderLabel: "Provider Preset",
      apiEndpointLabel: "OpenAI-Compatible Endpoint",
      apiModelLabel: "Model ID",
      apiKeyLabel: "API Key (stored locally only)",
      apiVideoLabel: "Pick a short local video (≤15s) to extract keyframes & analyze",
      apiRunBtn: "Extract Keyframes & Run Real VLM Analysis",
      apiCloseBtn: "Close",
      toastSaved: "Saved moment! Opening side-by-side interpretations.",
      toastLogged: "Response logged to your child's signal journal!",
      toastV3Updated: "Interpretations updated with your family memory!"
    },
    zh: {
      brandSub: "面向早期干预家庭的低负担沟通反思工具",
      modeV2: "当前实测原型 (v2)",
      modeV3: "读研 AI 构想 (v3)",
      focusPhone: "纯手机视图",
      exitFocus: "显示导览说明",
      apiLabBtn: "真接口实测",
      navMoments: "片段",
      navCapture: "记录",
      navExplore: "多解读",
      navStories: "案例库",
      navV3: "v3 AI",
      companionV2Kicker: "已落地原型 · 对应文书第 6、7 段",
      companionV2Title: "Little Signals (v2)：无 AI 介入的轻量化反思闭环",
      companionV2Desc: "家长实测暴露了两大痛点：劳累一天后没人想看完整长视频；且家长对同一手势的解读常有分歧。因此 v2 将回溯收窄为 10–15 秒单次微互动（One Exchange）+ 语音笔记，并把多种大白话解读并排展示，由家长选一种温和试探。",
      companionV2Quote: "“在开柜门的例子里，家长可以轮流开一次柜门，然后停顿等待，看看孩子是否愿意继续这个游戏。”",
      companionV3Kicker: "读研研究构想 · 对应文书第 9 段",
      companionV3Title: "v3 构想：AI 捕捉微线索 + 主动反问家庭隐性记忆",
      companionV3Desc: "摄像头能拍到儿子轻轻移开我的手，却拍不到昨晚的打喷嚏。v3 中 AI 负责定位细微动作与视线偏移，诚实暴露画面盲区并温和反问“之前发生了什么？”，最终评估脱离 AI 辅助后，家长日常自发回应度是否持久提升。",
      companionV3Quote: "“摄像头能拍到儿子移开我的手，但拍不到昨晚的打喷嚏。AI 可以问：‘之前发生了什么？’”",
      theoryHeading: "英文权威临床理论 → 界面映射",
      walkthroughHeading: "快速交互导览（点击直接跳转体验）",
      walkSteps: [
        { tab: "moments", mode: "v2", text: "浏览进餐、玩耍、共读三个日常场景的 10–15 秒单次微片段。" },
        { tab: "capture", mode: "v2", text: "体验 30 秒记录流：知情同意、裁切微片段、打困惑点、录语音笔记与三问引导。" },
        { tab: "explore", mode: "v2", text: "体验核心亮点（开柜门）：切换 3 张并排沟通意图卡、查看干预老师 O.W.L. 范例并记录孩子反应。" },
        { tab: "stories", mode: "v2", text: "按进餐 / 玩耍 / 共读筛选匿名家庭案例库，查看其他家庭的温和试探经验。" },
        { tab: "v3", mode: "v3", text: "切到 v3 读研构想：查看 AI 视觉识别检测框、回复“之前发生了什么？”并观察假设刷新与脱 AI 评估曲线。" }
      ],
      theories: [
        { title: "More Than Words (Hanen)", desc: "三大沟通意图（提要求 / 社交互动 / 共享注意）与 O.W.L.（观察-等待-倾听）策略。" },
        { title: "ESDM 早期丹佛模式", desc: "把共享注意三角与来回轮流互动（Turn-Taking）自然嵌入日常起居。" },
        { title: "SCERTS & Uniquely Human", desc: "行为即沟通（感官/情绪自我调节）与 Transactional Supports（调整家长回应而非强迫孩子）。" },
        { title: "Project ImPACT", desc: "通过模仿声音与跟随孩子焦点，推动从无意识行为走向有意识沟通。" }
      ],
      momentsTitle: "我的单次微互动",
      momentsSub: "10–15 秒日常片段 · 无打卡考核压力",
      newMomentBtn: "+ 记录一段 15 秒微互动",
      captureTitle: "记录单次微互动",
      captureSub: "30 秒低负担反思流",
      consentLabel: "家庭隐私知情同意：视频仅本地私密保存；分享到案例库前将彻底匿名化（去脸、去声纹、去姓名）。",
      uploadVideoBtn: "上传本地短视频（可选）",
      markMomentBtn: "★ 标记困惑瞬间",
      trimmedLabel: "已裁切片段",
      startLabel: "起点 (秒)",
      endLabel: "终点 (秒)",
      voiceHeading: "语音笔记（无需打字减负）",
      voiceRecStart: "点击麦克风口述",
      voiceRecStop: "正在录音…点击停止",
      voiceSampleBtn: "填入示例语音笔记",
      voicePlaceholder: "口述或编辑让你困惑的瞬间…",
      qHeading: "3 个经典引导问题（文书第 6 段）",
      q1Label: "1. 手势出现前刚发生了什么？",
      q2Label: "2. 你当时是怎么回应的？",
      q3Label: "3. 孩子接下来做了什么？",
      saveExploreBtn: "保存并进入并排多解读 →",
      exploreTitle: "并排探索多种解读",
      exploreBadge: "并排对比",
      explorePrompt: "同一个手势可能代表不同意思，点击切换视角：",
      teacherHeading: "干预老师共创回应范例",
      teacherBadge: "O.W.L. 温和试探",
      logHeading: "在日常互动中试完后，孩子是怎么反应的？",
      outcomes: [
        { id: "continued", label: "他笑了，并接着继续了这个互动！" },
        { id: "different", label: "他发出了另一种不同的信号" },
        { id: "away", label: "他走开了 / 此刻不太感兴趣" }
      ],
      loggedTag: "已记录",
      relatedStoryHeading: "相关匿名家庭案例",
      openStoriesBtn: "前往案例库阅读 →",
      storiesTitle: "匿名家庭案例库",
      storiesSub: "看看其他家庭如何温柔试探类似困惑",
      filterAll: "全部",
      filterMeals: "进餐",
      filterPlay: "玩耍",
      filterReading: "亲子共读",
      storyFirstThought: "最初以为：",
      storyAnotherLens: "换个视角：",
      storyTried: "尝试的回应：",
      storyNext: "孩子的反应：",
      privacyFooter: "绝不分享人脸、姓名或原声；每条案例均经知情同意与隐私脱敏。",
      v3Title: "AI 协同反思",
      v3Sub: "读研研究构想预览 · v3",
      v3Badge: "AI 构想",
      cvToggleOn: "隐藏视觉识别框",
      cvToggleOff: "显示视觉识别框",
      cvStatus: "AI 定位 2 处微线索 · 停顿 0.8s",
      cvBlindSpot: "⚠ 缺少上下文",
      aiPromptKicker: "AI 上下文反问 · 摄像头盲区",
      aiPromptQuestion: "“之前发生了什么？”",
      aiPromptDesc: "我在 0:03 捕捉到他轻轻移开你的手并转移视线，但摄像头看不到这段视频之前发生的事。这个玩具附近最近有过什么特别的互动吗？",
      v3SampleVoiceBtn: "填入“昨晚打喷嚏”记忆（文书原例）",
      v3ContextPlaceholder: "口述或输入摄像头拍不到的家庭背景…",
      v3UpdateBtn: "结合我的家庭记忆，刷新解读假设",
      v3UpdatedTitle: "人机共创解读（画面微线索 + 家庭隐性记忆）",
      v3EvalTitle: "读研评估构想：脱离 AI 后的日常回应度",
      v3EvalDesc: "检验撤除 AI 脚手架后，家长在日常自发沟通中的顺应回应与 O.W.L. 等待习惯是否持久提升。",
      apiTitle: "多模态大模型真接口实测（可选）",
      apiDesc: "默认离线演示零费用、永不报错，方便评审直接体验。如果你想在本地用真实 15 秒视频测试多模态分析，可选择国内合规直连的阿里云百炼（Qwen3-VL）或任意 OpenAI 兼容接口（Key 仅保存在你本地浏览器）：",
      apiProviderLabel: "服务商预设",
      apiEndpointLabel: "OpenAI 兼容接口地址",
      apiModelLabel: "模型名称",
      apiKeyLabel: "API Key（仅存本地 localStorage）",
      apiVideoLabel: "选择一段本地短视频（≤15秒），自动抽关键帧并分析",
      apiRunBtn: "浏览器自动抽帧并调用真 API 分析",
      apiCloseBtn: "关闭",
      toastSaved: "微片段已保存！正在打开并排解读视图。",
      toastLogged: "孩子反应已沉淀至家庭信号档案！",
      toastV3Updated: "已融合你的家庭记忆，刷新解读假设！"
    }
  },
  moments: [
    {
      id: "cupboard",
      scene: "play",
      duration: 12,
      markTime: 5,
      hasHeroImg: true,
      title: { en: "Opening the cupboard door repeatedly", zh: "反复开关厨房柜门" },
      meta: { en: "Play · Tonight, 8:15 PM", zh: "玩耍 · 今晚 20:15" },
      voiceNote: {
        en: "“He opened the kitchen cupboard three times and glanced back at me. My partner thought he wanted a snack, I wondered if it was a game.”",
        zh: "“他连续开了三次厨房柜门还回头看我。队友觉得他想拿零食，我怀疑他是不是想和我玩游戏。”"
      },
      q1: { en: "We just finished dinner cleanup near the counter.", zh: "我们刚在厨房台面收拾完晚饭。" },
      q2: { en: "I asked 'Do you want a snack?' and offered a cracker.", zh: "我问他“是不是想吃小饼干？”并递给他。" },
      q3: { en: "He ignored the cracker, closed the door, and opened it again.", zh: "他没接饼干，把门关上又重新打开了。" },
      selectedLens: "turn",
      loggedOutcome: "continued",
      lenses: [
        {
          id: "request",
          short: { en: "Lens A", zh: "视角 A" },
          title: { en: "Wants an item inside", zh: "想要柜子里的东西" },
          tag: { en: "Requesting · Hanen", zh: "提要求 · Hanen" },
          teacher: {
            en: "Kneel to his eye level, pause 3–5 seconds (O.W.L.), and gently point to the bowl or snack while naming it softly—see if he reaches or looks.",
            zh: "蹲下与他平视，先安静停顿 3–5 秒（O.W.L.），轻轻指向里面的碗或零食并轻声说出名字，观察他是否伸手或看向物品。"
          },
          chips: { en: ["Wait 3–5s quietly", "Name 1 object"], zh: ["安静等待 3–5 秒", "轻声命名 1 个物品"] }
        },
        {
          id: "turn",
          short: { en: "Lens B", zh: "视角 B" },
          title: { en: "Inviting a turn-taking game", zh: "邀请玩轮流开关门游戏" },
          tag: { en: "Social Interaction · ESDM", zh: "社交互动 · ESDM" },
          teacher: {
            en: "Open the cupboard door once in turn, smile, then pause and wait quietly to see whether he continues the game.",
            zh: "轮流帮他开一次柜门，温和微笑，然后停顿等待，看看他是否会接着开启下一轮游戏。"
          },
          chips: { en: ["Open in turn & wait", "Imitate door 'creak!'"], zh: ["轮流开门并等待", "模仿柜门“吱呀”声"] }
        },
        {
          id: "sensory",
          short: { en: "Lens C", zh: "视角 C" },
          title: { en: "Sound & rhythm to calm", zh: "用开关声音和节奏自我安抚" },
          tag: { en: "Self-Regulation · SCERTS", zh: "情绪调节 · SCERTS" },
          teacher: {
            en: "No need to interrupt or demand eye contact. Sit calmly nearby, quietly mirror the gentle rhythm, and keep the space unhurried.",
            zh: "不必打断或强求眼神对视。安静陪在旁边，接纳他通过熟悉节奏放松，等他自然抬头再轻声回应。"
          },
          chips: { en: ["Follow his pace", "No extra questions"], zh: ["顺应他的节奏", "减少连环发问"] }
        }
      ]
    },
    {
      id: "watercup",
      scene: "meals",
      duration: 9,
      markTime: 4,
      hasHeroImg: false,
      title: { en: "Pushing the water cup away", zh: "吃饭时反复推开水杯" },
      meta: { en: "Meals · Yesterday, 6:20 PM", zh: "进餐 · 昨天 18:20" },
      voiceNote: {
        en: "“He kept nudging his cup toward the edge and making a soft 'uh' sound right before I poured milk.”",
        zh: "“我刚要倒牛奶，他就一直把水杯往桌边推，还发出轻轻的‘嗯’声。”"
      },
      q1: { en: "I placed the green open cup next to his bowl.", zh: "我把绿色敞口杯放到他碗旁边。" },
      q2: { en: "I pulled the cup back and said 'Don't spill it.'", zh: "我把杯子拉回来，说“别弄洒了”。" },
      q3: { en: "He pushed it away again and looked at the sink.", zh: "他又推开了一次，视线往水池方向看。" },
      selectedLens: "choice",
      loggedOutcome: "continued",
      lenses: [
        {
          id: "protest",
          short: { en: "Lens A", zh: "视角 A" },
          title: { en: "Not thirsty right now", zh: "现在不想喝水" },
          tag: { en: "Protesting · Hanen", zh: "表达拒绝 · Hanen" },
          teacher: {
            en: "Acknowledge the push as a valid 'no thanks'—say 'All done cup' warmly and move it aside so he feels heard.",
            zh: "把推开当作一次有效的“不用了”——温和说“水杯先收起来”并移开，让他感受到非语言表达被听懂了。"
          },
          chips: { en: ["Validate 'no'", "Keep tone calm"], zh: ["认可“拒绝”信号", "保持语气平和"] }
        },
        {
          id: "choice",
          short: { en: "Lens B", zh: "视角 B" },
          title: { en: "Wants his familiar straw cup", zh: "想要另一个熟悉的吸管杯" },
          tag: { en: "Requesting · ImPACT", zh: "选择请求 · ImPACT" },
          teacher: {
            en: "Imitate his soft 'uh' sound, hold up two cups silently for 4 seconds, and wait to see which one he taps or glances at.",
            zh: "轻声模仿他的“嗯”声，把两个杯子安静举在视线前等待 4 秒，看他轻拍或看向哪一个。"
          },
          chips: { en: ["Imitate his sound", "Hold 2 choices & wait"], zh: ["模仿他的发声", "二选一并等待"] }
        },
        {
          id: "playful",
          short: { en: "Lens C", zh: "视角 C" },
          title: { en: "Testing cause-and-effect slide", zh: "在探索杯子滑动的因果趣味" },
          tag: { en: "Joint Attention · ESDM", zh: "共享注意 · ESDM" },
          teacher: {
            en: "Gently slide an empty cup back once with a playful 'whoosh!' sound and pause to see if he slides it back to you.",
            zh: "用空杯子轻轻推回去一次，配一个好玩的“咻——”声，停顿看他是否推回给你。"
          },
          chips: { en: ["Playful 'whoosh!'", "Wait for turn"], zh: ["配好玩拟声词", "等他接下一轮"] }
        }
      ]
    },
    {
      id: "trainbook",
      scene: "reading",
      duration: 11,
      markTime: 6,
      hasHeroImg: false,
      title: { en: "Flipping back to the same train page", zh: "共读时反复翻回同一页火车" },
      meta: { en: "Shared Reading · Two days ago", zh: "亲子共读 · 两天前" },
      voiceNote: {
        en: "“Every time I turned the page to continue the story, he pulled it right back to the blue train wheels.”",
        zh: "“每次我往后翻页想接着讲故事，他都把书拉回蓝色火车轮子那一页。”"
      },
      q1: { en: "We were reading bedtime picture book on the sofa.", zh: "我们正在沙发上读睡前绘本。" },
      q2: { en: "I tried to keep reading the printed sentences.", zh: "我试图照着书上的文字继续往下念。" },
      q3: { en: "He tapped the wheel twice and hummed softly.", zh: "他轻拍了两下车轮，轻轻哼了一声。" },
      selectedLens: "share",
      loggedOutcome: null,
      lenses: [
        {
          id: "share",
          short: { en: "Lens A", zh: "视角 A" },
          title: { en: "Sharing excitement about wheels", zh: "想和你分享对车轮的喜欢" },
          tag: { en: "Joint Attention · ESDM", zh: "共享注意 · ESDM" },
          teacher: {
            en: "Pause reading the text. Point to the wheel he tapped, imitate his hum or say 'chug-chug!', and wait for a glance.",
            zh: "先停下念正文。指着他拍的车轮，模仿他的哼声或说“咔嚓咔嚓”，然后停顿等他抬头看你。"
          },
          chips: { en: ["Drop the script", "Imitate his hum"], zh: ["放下照本宣科", "模仿他的哼声"] }
        },
        {
          id: "predict",
          short: { en: "Lens B", zh: "视角 B" },
          title: { en: "Comfort in a familiar page", zh: "在熟悉的画面里感到安心" },
          tag: { en: "Regulation · SCERTS", zh: "情绪安抚 · SCERTS" },
          teacher: {
            en: "Stay on the train page together without rushing. Slow your voice and let him decide when to turn.",
            zh: "安心陪他停留在火车页，放慢语速，把翻页的主动权交给他。"
          },
          chips: { en: ["Slow down", "Let him lead"], zh: ["放慢节奏", "让他主导翻页"] }
        },
        {
          id: "label",
          short: { en: "Lens C", zh: "视角 C" },
          title: { en: "Asking you to repeat a favorite word", zh: "想听你再说一遍他喜欢的词" },
          tag: { en: "Requesting · Hanen", zh: "请求重复 · Hanen" },
          teacher: {
            en: "Say 'Round wheel!' enthusiastically once, then pause expectantly with raised eyebrows to invite a sound or tap.",
            zh: "生动地说一次“圆圆的车轮！”，然后带着期待的微笑停顿，邀请他发声或再拍一次。"
          },
          chips: { en: ["Expectant pause", "1–2 vivid words"], zh: ["期待式停顿", "1–2 个生动词"] }
        }
      ]
    }
  ],
  stories: [
    {
      id: "s1",
      scene: "play",
      age: { en: "Play · Age 2.5", zh: "玩耍 · 2岁半" },
      title: { en: "Turning repetitive drawer opening into a 6-turn game", zh: "把反复开抽屉变成 6 轮躲猫猫游戏" },
      first: { en: "“He’s just stuck in a repetitive habit.”", zh: "“他只是陷入了重复开关的刻板动作。”" },
      another: { en: "He paused each time to check if I noticed.", zh: "每次打开后他其实都停顿了一下，看我有没有注意。" },
      tried: { en: "Opened it once in turn, whispered 'peek-a-boo!', and waited 4 seconds.", zh: "轮流帮他开一次，轻声说“躲猫猫！”，然后安静等待 4 秒。" },
      next: { en: "He laughed out loud and slid the drawer shut for my next turn!", zh: "他咯咯笑出声，把抽屉推回去等我下一轮！" }
    },
    {
      id: "s2",
      scene: "meals",
      age: { en: "Meals · Age 2", zh: "进餐 · 2岁" },
      title: { en: "Pushing the water cup wasn't refusal", zh: "推开水杯原来不是不想喝" },
      first: { en: "“He’s not thirsty and being picky.”", zh: "“他不渴，在挑剔闹脾气。”" },
      another: { en: "He wanted the familiar blue straw cup instead.", zh: "他其实想要平时熟悉的蓝色吸管杯。" },
      tried: { en: "Paused, imitated his soft 'uh' sound, and held up two cups silently.", zh: "停顿 4 秒，模仿他的“嗯”声，安静举起两个杯子让他选。" },
      next: { en: "He tapped the blue cup, looked right at me, and took a big sip.", zh: "他轻拍了蓝色杯子，抬头看着我，大口喝了水。" }
    },
    {
      id: "s3",
      scene: "reading",
      age: { en: "Shared Reading · Age 3", zh: "亲子共读 · 3岁" },
      title: { en: "Stopping the story text unlocked shared attention", zh: "不再硬念故事正文，反而等到了眼神交流" },
      first: { en: "“He won't sit still for a real book.”", zh: "“他根本坐不住听完一本绘本。”" },
      another: { en: "Flipping back to the train was his way of sharing excitement.", zh: "反复翻回火车页，是他想和我分享兴奋。" },
      tried: { en: "Dropped the printed text, pointed to the wheel, made 'chug-chug' and waited.", zh: "放下正文，指着车轮配音“咔嚓咔嚓”，然后停顿等待。" },
      next: { en: "He looked straight at my face and copied the rhythm twice.", zh: "他直直看向我的眼睛，学着节奏拍了两下。" }
    },
    {
      id: "s4",
      scene: "play",
      age: { en: "Play · Age 2.8", zh: "玩耍 · 2岁8个月" },
      title: { en: "Moving my hand away meant 'wait, my turn!'", zh: "把我的手推开，其实是想说“等一下，我自己来”" },
      first: { en: "“He doesn’t want to play with me.”", zh: "“他不想和我一起玩。”" },
      another: { en: "I was reaching in too fast before he finished placing the block.", zh: "他还没放稳积木，我的手伸得太快打断了他。" },
      tried: { en: "Pulled my hands back, smiled warmly, and waited silently for 5 seconds.", zh: "收回手微笑着安静等了 5 秒。" },
      next: { en: "Once he stacked it, he handed me the next wooden block!", zh: "放稳后，他竟然主动把下一块积木递到了我手里！" }
    }
  ],
  v3DefaultHypotheses: {
    en: [
      { title: "Requesting space / pausing parent's reach", tag: "Behavior Regulation · Hanen" },
      { title: "Sensory caution near the wooden blocks", tag: "Emotional Regulation · SCERTS" }
    ],
    zh: [
      { title: "希望家长先收回手 / 留出空间", tag: "行为调节 · Hanen" },
      { title: "对积木附近保持感官警觉", tag: "情绪调节 · SCERTS" }
    ]
  },
  v3SneezeSample: {
    en: "Last night I sneezed loudly right when I touched these blocks — he froze for a second, then giggled!",
    zh: "昨晚我一碰这块积木就打了个大喷嚏——他先愣了一下，然后咯咯笑起来！"
  }
};
