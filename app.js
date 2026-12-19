(function () {
  const STORAGE_KEY = "little_signals_demo_state_v1";
  const API_KEY_STORAGE = "little_signals_vlm_cfg_v1";

  const state = {
    lang: "en",
    mode: "v2", // "v2" | "v3"
    tab: "explore", // "moments" | "capture" | "explore" | "stories" | "v3"
    focusPhone: false,
    activeMomentId: "cupboard",
    storyFilter: "all",
    showCvBoxes: true,
    v3ContextText: "",
    v3Refreshed: false,
    v3CustomHypotheses: null,
    // Capture draft state
    capture: {
      consent: true,
      scene: "play",
      startSec: 2,
      endSec: 14,
      markSec: 5,
      videoUrl: null,
      voiceText: "",
      q1: "",
      q2: "",
      q3: "",
      isRecording: false
    },
    moments: JSON.parse(JSON.stringify(window.LS_DATA.moments))
  };

  // Load saved user logs if present
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved && Array.isArray(saved.moments)) {
      state.moments = saved.moments;
    }
  } catch (_) {}

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ moments: state.moments }));
    } catch (_) {}
  }

  function t(key) {
    return window.LS_DATA.ui[state.lang][key];
  }

  function tr(obj) {
    if (!obj) return "";
    return typeof obj === "string" ? obj : obj[state.lang] || obj.en || "";
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__lsToastTimer);
    window.__lsToastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function getActiveMoment() {
    return state.moments.find((m) => m.id === state.activeMomentId) || state.moments[0];
  }

  // Render Topbar & Left Companion Panel
  function renderChrome() {
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("btnLangEn").classList.toggle("active", state.lang === "en");
    document.getElementById("btnLangZh").classList.toggle("active", state.lang === "zh");

    const btnV2 = document.getElementById("btnModeV2");
    const btnV3 = document.getElementById("btnModeV3");
    btnV2.textContent = t("modeV2");
    btnV3.textContent = t("modeV3");
    btnV2.classList.toggle("active", state.mode === "v2");
    btnV3.classList.toggle("active", state.mode === "v3");
    btnV3.classList.toggle("v3-active", state.mode === "v3");

    const btnFocus = document.getElementById("btnFocus");
    btnFocus.textContent = state.focusPhone ? t("exitFocus") : t("focusPhone");
    btnFocus.classList.toggle("active", state.focusPhone);
    document.body.classList.toggle("focus-phone", state.focusPhone);

    document.getElementById("btnApiModal").textContent = t("apiLabBtn");

    // Left Companion Panel
    const isV3 = state.mode === "v3";
    const kicker = document.getElementById("compKicker");
    kicker.textContent = isV3 ? t("companionV3Kicker") : t("companionV2Kicker");
    kicker.className = "panel-kicker" + (isV3 ? " slate" : "");
    document.getElementById("compTitle").textContent = isV3 ? t("companionV3Title") : t("companionV2Title");
    document.getElementById("compDesc").textContent = isV3 ? t("companionV3Desc") : t("companionV2Desc");
    document.getElementById("compQuote").textContent = isV3 ? t("companionV3Quote") : t("companionV2Quote");

    document.getElementById("walkHeading").textContent = t("walkthroughHeading");
    const walkList = document.getElementById("walkList");
    walkList.innerHTML = t("walkSteps")
      .map(
        (s, idx) => `
      <li data-jump-mode="${s.mode}" data-jump-tab="${s.tab}">
        <span class="step-badge">${idx + 1}</span>
        <span>${s.text}</span>
      </li>`
      )
      .join("");

    walkList.querySelectorAll("li").forEach((li) => {
      li.addEventListener("click", () => {
        state.mode = li.dataset.jumpMode;
        state.tab = li.dataset.jumpTab;
        renderAll();
      });
    });

    document.getElementById("theoryHeading").textContent = t("theoryHeading");
    document.getElementById("theoryGrid").innerHTML = t("theories")
      .map(
        (th) => `
      <div class="theory-chip-card">
        <strong>${th.title}</strong>
        <span>${th.desc}</span>
      </div>`
      )
      .join("");

    // Phone Bottom Nav labels & active states
    document.getElementById("navLabelMoments").textContent = t("navMoments");
    document.getElementById("navLabelCapture").textContent = t("navCapture");
    document.getElementById("navLabelExplore").textContent = t("navExplore");
    document.getElementById("navLabelStories").textContent = state.mode === "v3" ? t("navV3") : t("navStories");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      const tabName = btn.dataset.tab;
      const active =
        (state.mode === "v3" && tabName === "stories") ||
        (state.mode === "v2" && tabName === state.tab);
      btn.classList.toggle("active", active);
      btn.classList.toggle("v3-tab", state.mode === "v3" && tabName === "stories");
    });
  }

  // Screen 1: Moments
  function renderMoments(container) {
    const sceneLabel = {
      play: state.lang === "en" ? "Play" : "玩耍",
      meals: state.lang === "en" ? "Meals" : "进餐",
      reading: state.lang === "en" ? "Shared Reading" : "亲子共读"
    };

    container.innerHTML = `
      <div class="screen-head">
        <div>
          <h3 class="serif">${t("momentsTitle")}</h3>
          <div class="sub">${t("momentsSub")}</div>
        </div>
        <span class="pill pill-sage">v2</span>
      </div>

      ${state.moments
        .map((m) => {
          const outcomeDone = Boolean(m.loggedOutcome);
          const thumbHtml = m.hasHeroImg
            ? `<img src="assets/cupboard_editorial.jpg" alt="cupboard" />`
            : `<svg viewBox="0 0 80 64" width="100%" height="100%"><rect width="80" height="64" fill="#EFE8DC"/><circle cx="40" cy="30" r="15" fill="${
                m.scene === "meals" ? "#FBF0EB" : "#EEF3F6"
              }" stroke="${m.scene === "meals" ? "#C86D4B" : "#4A6274"}" stroke-width="1.5"/><text x="40" y="34" text-anchor="middle" font-size="13" fill="#232A26">${
                m.scene === "meals" ? "☕" : "📖"
              }</text></svg>`;
          return `
            <div class="m-card moment-card" data-open-moment="${m.id}">
              <div class="moment-thumb-row">
                <div class="moment-thumb">
                  ${thumbHtml}
                  <span class="moment-dur">${m.duration}s</span>
                </div>
                <div style="flex:1; min-width:0;">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:3px;">
                    <span class="pill ${m.scene === "play" ? "pill-sage" : m.scene === "meals" ? "pill-amber" : "pill-slate"}" style="font-size:9.5px; padding:2px 7px;">${
                      sceneLabel[m.scene] || m.scene
                    }</span>
                    <span style="font-size:10px; color:${outcomeDone ? "var(--sage)" : "var(--terra)"}; font-weight:700;">
                      ${outcomeDone ? (state.lang === "en" ? "✓ Logged" : "✓ 已记录反应") : state.lang === "en" ? "● Exploring" : "● 探索中"}
                    </span>
                  </div>
                  <div style="font-size:13px; font-weight:700; color:var(--ink); line-height:1.25;">${tr(m.title)}</div>
                  <div style="font-size:10.5px; color:var(--muted); margin-top:2px;">${tr(m.meta)}</div>
                </div>
              </div>
              <div style="font-size:11px; color:var(--muted); margin-top:8px; line-height:1.4; font-style:italic; border-top:1px dashed var(--border); padding-top:7px;">
                ${tr(m.voiceNote)}
              </div>
            </div>
          `;
        })
        .join("")}

      <button class="primary-btn" id="btnGoCapture">${t("newMomentBtn")}</button>
    `;

    container.querySelectorAll("[data-open-moment]").forEach((card) => {
      card.addEventListener("click", () => {
        state.activeMomentId = card.dataset.openMoment;
        state.tab = "explore";
        renderAll();
      });
    });

    document.getElementById("btnGoCapture").addEventListener("click", () => {
      state.tab = "capture";
      renderAll();
    });
  }

  // Screen 2: Capture
  function renderCapture(container) {
    const c = state.capture;
    const totalLen = 20;
    const winLeft = Math.round((c.startSec / totalLen) * 100);
    const winWidth = Math.max(15, Math.round(((c.endSec - c.startSec) / totalLen) * 100));
    const pinLeft = Math.round((c.markSec / totalLen) * 100);
    const clipDur = Math.max(3, c.endSec - c.startSec);

    container.innerHTML = `
      <div class="screen-head">
        <div>
          <h3 class="serif">${t("captureTitle")}</h3>
          <div class="sub">${t("captureSub")}</div>
        </div>
        <span class="pill pill-sage">v2</span>
      </div>

      <label class="m-card" style="display:flex; gap:8px; align-items:flex-start; background:var(--slate-light); border-color:#D3E0E8; cursor:pointer; padding:9px 11px;">
        <input type="checkbox" id="chkConsent" ${c.consent ? "checked" : ""} style="margin-top:2px; accent-color:var(--sage);" />
        <span style="font-size:10.5px; color:#344856; line-height:1.4;">${t("consentLabel")}</span>
      </label>

      <div class="m-card" style="padding:9px;">
        <div class="video-stage">
          ${
            c.videoUrl
              ? `<video id="localVideoEl" src="${c.videoUrl}" controls playsinline></video>`
              : `<img src="assets/cupboard_editorial.jpg" alt="One exchange preview" />`
          }
          <div class="video-badge">★ ${state.lang === "en" ? "Puzzling" : "困惑瞬间"} · 0:${String(c.markSec).padStart(2, "0")}</div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; gap:6px; flex-wrap:wrap;">
          <span style="font-size:10.5px; color:var(--muted);">${t("trimmedLabel")}: <strong style="color:var(--sage);">0:${String(c.startSec).padStart(2, "0")}–0:${String(c.endSec).padStart(2, "0")} (${clipDur}s)</strong></span>
          <div style="display:flex; gap:5px;">
            <label class="secondary-btn" style="padding:4px 8px; font-size:10.5px; cursor:pointer;">
              ${t("uploadVideoBtn")}
              <input type="file" id="videoFileInput" accept="video/*" style="display:none;" />
            </label>
            <button class="secondary-btn" id="btnMarkNow" style="padding:4px 8px; font-size:10.5px; color:var(--terra); border-color:#ECC8B8;">${t("markMomentBtn")}</button>
          </div>
        </div>

        <div class="timeline-track">
          <div class="timeline-window" style="left:${winLeft}%; width:${winWidth}%;"></div>
          <div class="timeline-pin" style="left:${pinLeft}%;"></div>
        </div>

        <div class="range-row">
          <label>${t("startLabel")}: <strong>${c.startSec}s</strong>
            <input type="range" id="rngStart" min="0" max="12" value="${c.startSec}" />
          </label>
          <label>${t("endLabel")}: <strong>${c.endSec}s</strong>
            <input type="range" id="rngEnd" min="6" max="20" value="${c.endSec}" />
          </label>
        </div>
      </div>

      <div class="voice-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:7px;">
          <span style="font-size:11.5px; font-weight:700; color:var(--terra);">● ${t("voiceHeading")}</span>
          <button class="secondary-btn" id="btnFillVoice" style="padding:3px 8px; font-size:10px; border-color:#E5BEA9; color:var(--terra);">${t("voiceSampleBtn")}</button>
        </div>
        <div class="voice-controls">
          <button class="rec-btn ${c.isRecording ? "recording" : ""}" id="btnRec" title="Voice">
            ${c.isRecording ? "■" : "🎤"}
          </button>
          <div style="flex:1;">
            <div style="font-size:10.5px; font-weight:700; color:#5C3221; margin-bottom:3px;">
              ${c.isRecording ? t("voiceRecStop") : t("voiceRecStart")}
            </div>
            <div class="wave-bars">
              ${[8, 14, 19, 11, 17, 13, 20, 9, 15, 12, 18, 8, 14, 10]
                .map((h) => `<div class="wave-bar" style="height:${c.isRecording ? Math.min(22, h + 3) : h}px;"></div>`)
                .join("")}
            </div>
          </div>
        </div>
        <textarea class="textarea-clean" id="txtVoice" rows="2" placeholder="${t("voicePlaceholder")}">${c.voiceText}</textarea>
      </div>

      <div class="m-card" style="display:flex; flex-direction:column; gap:7px;">
        <div style="font-size:11.5px; font-weight:700; color:var(--ink);">${t("qHeading")}</div>
        <input class="input-clean" id="inpQ1" placeholder="${t("q1Label")}" value="${c.q1}" />
        <input class="input-clean" id="inpQ2" placeholder="${t("q2Label")}" value="${c.q2}" />
        <input class="input-clean" id="inpQ3" placeholder="${t("q3Label")}" value="${c.q3}" />
      </div>

      <button class="primary-btn" id="btnSaveCapture">${t("saveExploreBtn")}</button>
    `;

    document.getElementById("chkConsent").addEventListener("change", (e) => {
      state.capture.consent = e.target.checked;
    });

    document.getElementById("videoFileInput").addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (!f) return;
      state.capture.videoUrl = URL.createObjectURL(f);
      renderAll();
    });

    document.getElementById("rngStart").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      state.capture.startSec = Math.min(val, state.capture.endSec - 3);
      renderAll();
    });

    document.getElementById("rngEnd").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      state.capture.endSec = Math.max(val, state.capture.startSec + 3);
      renderAll();
    });

    document.getElementById("btnMarkNow").addEventListener("click", () => {
      state.capture.markSec = Math.round((state.capture.startSec + state.capture.endSec) / 2);
      renderAll();
    });

    document.getElementById("btnRec").addEventListener("click", () => {
      state.capture.isRecording = !state.capture.isRecording;
      if (!state.capture.isRecording && !state.capture.voiceText.trim()) {
        state.capture.voiceText =
          state.lang === "en"
            ? "He opened the cupboard door three times and glanced back at me—we weren't sure if he wanted a snack or a game."
            : "他连续开了三次柜门还回头看我，我们不确定他是想要零食，还是想和我玩游戏。";
      }
      renderAll();
    });

    document.getElementById("btnFillVoice").addEventListener("click", () => {
      state.capture.voiceText =
        state.lang === "en"
          ? "He opened the cupboard door three times and glanced back at me. My partner thought he wanted a snack, I wondered if it was a game."
          : "他连续开了三次厨房柜门还回头看我。队友觉得他想拿零食，我怀疑他是不是想和我玩游戏。";
      state.capture.q1 = state.lang === "en" ? "Just finished dinner cleanup." : "刚收拾完晚饭。";
      state.capture.q2 = state.lang === "en" ? "Offered a cracker." : "递给他一块小饼干。";
      state.capture.q3 = state.lang === "en" ? "Closed the door and opened it again." : "没接饼干，关上门又重新打开。";
      renderAll();
    });

    document.getElementById("txtVoice").addEventListener("input", (e) => (state.capture.voiceText = e.target.value));
    document.getElementById("inpQ1").addEventListener("input", (e) => (state.capture.q1 = e.target.value));
    document.getElementById("inpQ2").addEventListener("input", (e) => (state.capture.q2 = e.target.value));
    document.getElementById("inpQ3").addEventListener("input", (e) => (state.capture.q3 = e.target.value));

    document.getElementById("btnSaveCapture").addEventListener("click", () => {
      if (!state.capture.consent) {
        showToast(state.lang === "en" ? "Please confirm family-only consent first." : "请先勾选家庭隐私知情同意。");
        return;
      }
      const newId = "custom_" + Date.now();
      const base = window.LS_DATA.moments[0];
      const voice =
        state.capture.voiceText.trim() ||
        (state.lang === "en" ? "Recorded a short puzzling exchange." : "记录了一段令人困惑的微互动。");
      state.moments.unshift({
        id: newId,
        scene: "play",
        duration: Math.max(3, state.capture.endSec - state.capture.startSec),
        markTime: state.capture.markSec,
        hasHeroImg: true,
        title: { en: "New One-Exchange Clip", zh: "新记录的单次微片段" },
        meta: { en: "Play · Just now", zh: "玩耍 · 刚刚" },
        voiceNote: { en: `“${voice}”`, zh: `“${voice}”` },
        q1: { en: state.capture.q1 || base.q1.en, zh: state.capture.q1 || base.q1.zh },
        q2: { en: state.capture.q2 || base.q2.en, zh: state.capture.q2 || base.q2.zh },
        q3: { en: state.capture.q3 || base.q3.en, zh: state.capture.q3 || base.q3.zh },
        selectedLens: "turn",
        loggedOutcome: null,
        lenses: JSON.parse(JSON.stringify(base.lenses))
      });
      state.activeMomentId = newId;
      state.tab = "explore";
      persist();
      renderAll();
      showToast(t("toastSaved"));
    });
  }

  // Screen 3: Explore (Side-by-Side Interpretations)
  function renderExplore(container) {
    const m = getActiveMoment();
    const activeLens = m.lenses.find((l) => l.id === m.selectedLens) || m.lenses[0];

    container.innerHTML = `
      <div class="screen-head">
        <div>
          <h3 class="serif">${t("exploreTitle")}</h3>
          <div class="sub">${tr(m.title)} · ${m.duration}s</div>
        </div>
        <span class="pill pill-terra">${t("exploreBadge")}</span>
      </div>

      <!-- Mini Clip Header + Voice Note -->
      <div class="m-card" style="padding:10px 11px;">
        <div style="display:flex; gap:10px; align-items:center;">
          <div class="moment-thumb" style="width:66px; height:52px;">
            ${
              m.hasHeroImg
                ? `<img src="assets/cupboard_editorial.jpg" alt="clip" />`
                : `<span style="font-size:20px;">${m.scene === "meals" ? "☕" : "📖"}</span>`
            }
            <span class="moment-dur">0:0${m.markTime}</span>
          </div>
          <div style="font-size:11px; color:#5A3323; font-style:italic; line-height:1.4; flex:1;">
            ${tr(m.voiceNote)}
          </div>
        </div>
      </div>

      <!-- 3 Side-by-Side Lenses -->
      <div style="font-size:11px; font-weight:700; color:var(--muted);">${t("explorePrompt")}</div>
      <div class="lenses-grid">
        ${m.lenses
          .map((lens) => {
            const sel = lens.id === activeLens.id;
            return `
            <button class="lens-card ${sel ? "selected" : ""}" data-select-lens="${lens.id}">
              <span class="pill ${sel ? "pill-sage" : "pill-amber"}" style="${
                sel ? "background:var(--sage); color:#fff;" : ""
              } font-size:9px; padding:2px 6px;">${sel ? "✓ " : ""}${tr(lens.short)}</span>
              <div class="lens-title">${tr(lens.title)}</div>
              <div class="lens-tag">${tr(lens.tag)}</div>
            </button>`;
          })
          .join("")}
      </div>

      <!-- Intervention Teacher Suggestion -->
      <div class="m-card" style="border-left:4px solid var(--sage);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span style="font-size:11px; font-weight:800; color:var(--sage);">${t("teacherHeading")}</span>
          <span class="pill pill-sage" style="font-size:9.5px;">${t("teacherBadge")}</span>
        </div>
        <div style="font-size:12.5px; font-weight:700; color:var(--ink); line-height:1.45; margin-bottom:8px;">
          “${tr(activeLens.teacher)}”
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          ${activeLens.chips[state.lang]
            .map((ch) => `<span class="pill" style="background:#F3EFE8; color:var(--muted); font-size:10px;">${ch}</span>`)
            .join("")}
        </div>
      </div>

      <!-- Log Child's Real-Life Response -->
      <div class="m-card" style="background:#FAF7F2;">
        <div style="font-size:11.5px; font-weight:700; color:var(--ink); margin-bottom:8px;">${t("logHeading")}</div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          ${t("outcomes")
            .map((o) => {
              const isLogged = m.loggedOutcome === o.id;
              return `
              <button class="outcome-btn ${isLogged ? "logged" : ""}" data-log-outcome="${o.id}">
                <span>${isLogged ? "✓ " : ""}${o.label}</span>
                ${isLogged ? `<span style="font-size:10px; opacity:0.9;">${t("loggedTag")}</span>` : ""}
              </button>`;
            })
            .join("")}
        </div>
      </div>

      <!-- Related Story Jump -->
      <div class="m-card" style="background:var(--slate-light); border-color:#D2DFE7; display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <div>
          <div style="font-size:10.5px; font-weight:700; color:var(--slate);">${t("relatedStoryHeading")}</div>
          <div style="font-size:11px; color:#344856; margin-top:2px;">${tr(window.LS_DATA.stories[0].title)}</div>
        </div>
        <button class="secondary-btn" id="btnJumpStories" style="white-space:nowrap; font-size:10.5px; color:var(--slate); border-color:#B7CAD7;">${t("openStoriesBtn")}</button>
      </div>
    `;

    container.querySelectorAll("[data-select-lens]").forEach((btn) => {
      btn.addEventListener("click", () => {
        m.selectedLens = btn.dataset.selectLens;
        persist();
        renderAll();
      });
    });

    container.querySelectorAll("[data-log-outcome]").forEach((btn) => {
      btn.addEventListener("click", () => {
        m.loggedOutcome = btn.dataset.logOutcome;
        persist();
        renderAll();
        showToast(t("toastLogged"));
      });
    });

    document.getElementById("btnJumpStories").addEventListener("click", () => {
      state.tab = "stories";
      renderAll();
    });
  }

  // Screen 4: Anonymized Stories
  function renderStories(container) {
    const filtered =
      state.storyFilter === "all"
        ? window.LS_DATA.stories
        : window.LS_DATA.stories.filter((s) => s.scene === state.storyFilter);

    container.innerHTML = `
      <div class="screen-head">
        <div>
          <h3 class="serif">${t("storiesTitle")}</h3>
          <div class="sub">${t("storiesSub")}</div>
        </div>
      </div>

      <div class="filter-row">
        ${[
          { id: "all", label: t("filterAll") },
          { id: "meals", label: t("filterMeals") },
          { id: "play", label: t("filterPlay") },
          { id: "reading", label: t("filterReading") }
        ]
          .map(
            (f) => `<button class="filter-pill ${state.storyFilter === f.id ? "active" : ""}" data-filter="${f.id}">${f.label}</button>`
          )
          .join("")}
      </div>

      ${filtered
        .map(
          (s) => `
        <div class="m-card" style="display:flex; flex-direction:column; gap:6px;">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="pill ${s.scene === "play" ? "pill-sage" : s.scene === "meals" ? "pill-amber" : "pill-slate"}">${tr(s.age)}</span>
            <span style="font-size:10px; color:var(--muted);">${state.lang === "en" ? "Anonymized" : "已匿名脱敏"}</span>
          </div>
          <div style="font-size:13px; font-weight:800; color:var(--ink); line-height:1.3;">${tr(s.title)}</div>
          <div style="font-size:11.3px; color:var(--muted); line-height:1.45;">
            <strong>${t("storyFirstThought")}</strong> ${tr(s.first)}<br/>
            <strong>${t("storyAnotherLens")}</strong> ${tr(s.another)}
          </div>
          <div style="background:var(--sage-light); border-radius:9px; padding:8px 10px; font-size:11.2px; color:#274739; line-height:1.45;">
            <strong>${t("storyTried")}</strong> ${tr(s.tried)}<br/>
            <strong>${t("storyNext")}</strong> ${tr(s.next)}
          </div>
        </div>`
        )
        .join("")}

      <div style="text-align:center; font-size:10.5px; color:var(--muted); padding:8px 10px; border:1px dashed var(--border); border-radius:10px;">
        ${t("privacyFooter")}
      </div>
    `;

    container.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.storyFilter = btn.dataset.filter;
        renderAll();
      });
    });
  }

  // Screen 5: v3 Master's AI Vision
  function renderV3(container) {
    const hypotheses = state.v3Refreshed
      ? state.v3CustomHypotheses ||
        (state.lang === "en"
          ? [
              { title: "Anticipating the funny sneeze game again", tag: "Social Play · ESDM", highlight: true },
              { title: "Checking if the loud sound will happen again", tag: "Caution / Regulation · SCERTS", highlight: false }
            ]
          : [
              { title: "在期待昨晚“打喷嚏”的搞笑互动重演", tag: "社交游戏 · ESDM", highlight: true },
              { title: "有点小心翼翼，确认会不会再发出大声音", tag: "情绪调节 · SCERTS", highlight: false }
            ])
      : window.LS_DATA.v3DefaultHypotheses[state.lang];

    container.innerHTML = `
      <div class="screen-head">
        <div>
          <h3 class="serif">${t("v3Title")}</h3>
          <div class="sub">${t("v3Sub")}</div>
        </div>
        <span class="pill pill-slate" style="background:var(--slate); color:#fff;">${t("v3Badge")}</span>
      </div>

      <!-- AI Computer Vision Cue Recognition Stage -->
      <div class="cv-stage">
        <div style="position:relative; border-radius:9px; overflow:hidden;">
          <svg viewBox="0 0 320 172" width="100%" style="display:block;" xmlns="http://www.w3.org/2000/svg">
            <rect width="320" height="172" fill="#F2ECE2"/>
            <ellipse cx="160" cy="152" rx="135" ry="22" fill="#E3D7C5"/>
            <rect x="200" y="114" width="32" height="28" rx="4" fill="#D99B43" stroke="#8C6D4F" stroke-width="1.2"/>
            <rect x="238" y="122" width="26" height="20" rx="4" fill="#7EA393" stroke="#3F6A58" stroke-width="1.2"/>

            <!-- Child -->
            <circle cx="96" cy="58" r="22" fill="#F0CBB0" stroke="#7A5B3E" stroke-width="1.4"/>
            <path d="M75 50 Q94 28 118 46 Q113 31 96 31 Q78 34 75 50 Z" fill="#4A3A31"/>
            <circle cx="104" cy="58" r="2.2" fill="#242A27"/>
            <path d="M75 82 L117 82 L122 142 L70 142 Z" fill="#C86D4B"/>

            <!-- Child gently moving parent hand -->
            <path d="M112 97 L168 100" stroke="#F0CBB0" stroke-width="12" stroke-linecap="round"/>
            <path d="M286 86 L190 102" stroke="#E8BE9E" stroke-width="15" stroke-linecap="round"/>
            <circle cx="182" cy="102" r="10" fill="#E8BE9E" stroke="#7A5B3E" stroke-width="1.2"/>
            <circle cx="168" cy="100" r="8" fill="#F0CBB0" stroke="#7A5B3E" stroke-width="1.2"/>

            ${
              state.showCvBoxes
                ? `
              <rect x="148" y="76" width="64" height="48" rx="6" fill="#C86D4B" fill-opacity="0.16" stroke="#C86D4B" stroke-width="2" stroke-dasharray="5 3"/>
              <rect x="142" y="55" width="114" height="18" rx="5" fill="#C86D4B"/>
              <text x="199" y="67" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Hand-move · 0:03</text>

              <rect x="70" y="32" width="52" height="48" rx="6" fill="#3F6A58" fill-opacity="0.14" stroke="#3F6A58" stroke-width="1.8" stroke-dasharray="4 3"/>
              <rect x="12" y="12" width="104" height="18" rx="5" fill="#3F6A58"/>
              <text x="64" y="24" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">Gaze shift · 0:04</text>

              <path d="M172 132 L206 132" stroke="#C86D4B" stroke-width="2.2"/>
              <polygon points="203,128 212,132 203,136" fill="#C86D4B"/>
            `
                : ""
            }
          </svg>
          <button id="btnToggleCv" style="position:absolute; right:8px; bottom:8px; border:none; background:rgba(28,34,31,0.78); color:#fff; font-size:10px; font-weight:700; padding:4px 9px; border-radius:99px; cursor:pointer;">
            ${state.showCvBoxes ? t("cvToggleOn") : t("cvToggleOff")}
          </button>
        </div>
        <div class="cv-footer">
          <span>${t("cvStatus")}</span>
          <span style="color:#F0B39A; font-weight:700;">${t("cvBlindSpot")}</span>
        </div>
      </div>

      <!-- AI Proactive Context Prompt -->
      <div class="m-card" style="background:var(--slate-light); border:1.5px solid var(--slate);">
        <div style="font-size:10px; font-weight:700; color:var(--slate); margin-bottom:3px;">${t("aiPromptKicker")}</div>
        <div style="font-size:15px; font-weight:800; color:var(--ink); margin-bottom:4px;">${t("aiPromptQuestion")}</div>
        <div style="font-size:11.2px; color:#344856; line-height:1.45;">${t("aiPromptDesc")}</div>
      </div>

      <!-- Family Memory Reply -->
      <div class="voice-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; gap:6px;">
          <span style="font-size:11px; font-weight:700; color:var(--terra);">🎤 ${state.lang === "en" ? "Your Family Memory" : "补充家庭隐性记忆"}</span>
          <button class="secondary-btn" id="btnV3Sample" style="padding:3px 8px; font-size:9.8px; color:var(--terra); border-color:#E5BEA9;">${t("v3SampleVoiceBtn")}</button>
        </div>
        <textarea class="textarea-clean" id="txtV3Context" rows="2" placeholder="${t("v3ContextPlaceholder")}">${state.v3ContextText}</textarea>
        <button class="primary-btn slate" id="btnV3Update" style="margin-top:8px; padding:9px;">${t("v3UpdateBtn")}</button>
      </div>

      <!-- Updated Co-Created Hypotheses -->
      <div class="m-card" style="${state.v3Refreshed ? "background:var(--sage-light); border-color:var(--sage);" : ""}">
        <div style="font-size:11px; font-weight:800; color:${state.v3Refreshed ? "var(--sage)" : "var(--muted)"}; margin-bottom:6px;">
          ${state.v3Refreshed ? "✓ " + t("v3UpdatedTitle") : state.lang === "en" ? "Before your context (camera-only guess):" : "补充上下文前（仅凭画面猜测）："}
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          ${hypotheses
            .map(
              (h) => `
            <div style="background:#fff; border:1px solid ${h.highlight ? "var(--sage)" : "var(--border)"}; border-radius:9px; padding:7px 9px;">
              <div style="font-size:11.8px; font-weight:700; color:var(--ink);">${h.title}</div>
              <div style="font-size:10px; color:var(--sage); margin-top:2px;">${h.tag}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <!-- Evaluation Without AI -->
      <div class="m-card">
        <div style="font-size:11.5px; font-weight:800; color:var(--sage); margin-bottom:4px;">${t("v3EvalTitle")}</div>
        <div style="font-size:10.8px; color:var(--muted); line-height:1.4; margin-bottom:8px;">${t("v3EvalDesc")}</div>
        <svg viewBox="0 0 300 108" width="100%" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="8" width="272" height="74" rx="7" fill="#FAF7F2" stroke="#E7DFD3"/>
          <rect x="188" y="8" width="102" height="74" fill="#EAF2EE" opacity="0.75"/>
          <line x1="188" y1="8" x2="188" y2="82" stroke="#3F6A58" stroke-dasharray="3 3"/>
          <text x="103" y="21" text-anchor="middle" font-size="8" fill="#606C65">${state.lang === "en" ? "Weeks 1–8: AI Co-Reflection" : "第 1–8 周：AI 辅助反思"}</text>
          <text x="239" y="21" text-anchor="middle" font-size="8" font-weight="700" fill="#3F6A58">${state.lang === "en" ? "No-AI Follow-up" : "无 AI 独立随访"}</text>
          <path d="M32 68 Q85 60 132 44 T188 32 Q235 30 278 27" fill="none" stroke="#3F6A58" stroke-width="2.5"/>
          <circle cx="32" cy="68" r="3.5" fill="#3F6A58"/>
          <circle cx="110" cy="50" r="3.5" fill="#3F6A58"/>
          <circle cx="188" cy="32" r="3.5" fill="#3F6A58"/>
          <circle cx="278" cy="27" r="4" fill="#C86D4B"/>
          <text x="32" y="96" text-anchor="middle" font-size="8" fill="#606C65">W1</text>
          <text x="110" y="96" text-anchor="middle" font-size="8" fill="#606C65">W4</text>
          <text x="188" y="96" text-anchor="middle" font-size="8" fill="#606C65">W8</text>
          <text x="270" y="96" text-anchor="middle" font-size="8" font-weight="700" fill="#3F6A58">${state.lang === "en" ? "No AI" : "无 AI"}</text>
        </svg>
      </div>
    `;

    document.getElementById("btnToggleCv").addEventListener("click", () => {
      state.showCvBoxes = !state.showCvBoxes;
      renderAll();
    });

    document.getElementById("btnV3Sample").addEventListener("click", () => {
      state.v3ContextText = window.LS_DATA.v3SneezeSample[state.lang];
      renderAll();
    });

    document.getElementById("txtV3Context").addEventListener("input", (e) => {
      state.v3ContextText = e.target.value;
    });

    document.getElementById("btnV3Update").addEventListener("click", () => {
      const ctx = state.v3ContextText.trim();
      if (!ctx) {
        state.v3ContextText = window.LS_DATA.v3SneezeSample[state.lang];
      }
      state.v3Refreshed = true;
      if (ctx && !ctx.toLowerCase().includes("sneeze") && !ctx.includes("喷嚏")) {
        state.v3CustomHypotheses =
          state.lang === "en"
            ? [
                { title: `Connected to your memory: “${ctx.slice(0, 48)}…”`, tag: "Family Context · Social Play", highlight: true },
                { title: "Checking your reaction before continuing", tag: "Joint Attention · ESDM", highlight: false }
              ]
            : [
                { title: `结合你的家庭记忆：“${ctx.slice(0, 26)}…”`, tag: "家庭上下文 · 社交互动", highlight: true },
                { title: "试探你的反应，确认是否继续互动", tag: "共享注意 · ESDM", highlight: false }
              ];
      } else {
        state.v3CustomHypotheses = null;
      }
      renderAll();
      showToast(t("toastV3Updated"));
    });
  }

  function renderPhoneScreen() {
    const content = document.getElementById("phoneContent");
    if (state.mode === "v3") {
      renderV3(content);
      return;
    }
    if (state.tab === "moments") renderMoments(content);
    else if (state.tab === "capture") renderCapture(content);
    else if (state.tab === "explore") renderExplore(content);
    else renderStories(content);
  }

  function scrollToTopOnMobile() {
    if (window.innerWidth <= 640) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const content = document.getElementById("phoneContent");
      if (content) content.scrollTop = 0;
    }
  }

  function renderApiModalText() {
    document.getElementById("apiModalTitle").textContent = t("apiTitle");
    document.getElementById("apiModalDesc").textContent = t("apiDesc");
    document.getElementById("lblApiProvider").textContent = t("apiProviderLabel");
    document.getElementById("lblApiEndpoint").textContent = t("apiEndpointLabel");
    document.getElementById("lblApiModel").textContent = t("apiModelLabel");
    document.getElementById("lblApiKey").textContent = t("apiKeyLabel");
    document.getElementById("lblApiVideo").textContent = t("apiVideoLabel");
    document.getElementById("btnRunVlm").textContent = t("apiRunBtn");
    document.getElementById("btnCloseApi").textContent = t("apiCloseBtn");
  }

  function renderAll() {
    renderChrome();
    renderPhoneScreen();
    renderApiModalText();
  }

  // Real Browser Keyframe Extraction + OpenAI-Compatible VLM Call
  async function extractKeyframesFromFile(file, frameCount = 6) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const video = document.createElement("video");
      video.src = url;
      video.muted = true;
      video.playsInline = true;
      video.onloadedmetadata = async () => {
        const dur = Math.min(video.duration || 10, 15);
        const canvas = document.createElement("canvas");
        const w = 480;
        const h = Math.round((video.videoHeight / (video.videoWidth || 1)) * w) || 270;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        const frames = [];
        for (let i = 0; i < frameCount; i++) {
          const time = (dur / frameCount) * i + 0.2;
          await new Promise((res) => {
            video.currentTime = Math.min(time, dur);
            video.onseeked = () => {
              ctx.drawImage(video, 0, 0, w, h);
              frames.push(canvas.toDataURL("image/jpeg", 0.72));
              res();
            };
          });
        }
        URL.revokeObjectURL(url);
        resolve(frames);
      };
      video.onerror = () => reject(new Error("Could not decode local video."));
    });
  }

  function setupEvents() {
    document.getElementById("btnLangEn").addEventListener("click", () => {
      state.lang = "en";
      renderAll();
    });
    document.getElementById("btnLangZh").addEventListener("click", () => {
      state.lang = "zh";
      renderAll();
    });
    document.getElementById("btnModeV2").addEventListener("click", () => {
      state.mode = "v2";
      if (state.tab === "v3") state.tab = "explore";
      renderAll();
    });
    document.getElementById("btnModeV3").addEventListener("click", () => {
      state.mode = "v3";
      renderAll();
    });
    document.getElementById("btnFocus").addEventListener("click", () => {
      state.focusPhone = !state.focusPhone;
      renderAll();
    });

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.tab;
        if (state.mode === "v3" && tab !== "stories") {
          state.mode = "v2";
        }
        if (state.mode === "v2") {
          state.tab = tab;
        }
        renderAll();
        scrollToTopOnMobile();
      });
    });

    // API Modal
    const modal = document.getElementById("apiModal");
    const selProvider = document.getElementById("selProvider");
    const inpEndpoint = document.getElementById("inpEndpoint");
    const inpModel = document.getElementById("inpModel");
    const inpKey = document.getElementById("inpApiKey");
    const outBox = document.getElementById("apiOutputBox");

    const presets = {
      qwen: {
        endpoint: "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions",
        model: "qwen3-vl-plus"
      },
      glm: {
        endpoint: "https://open.bigmodel.cn/api/paas/v4/chat/completions",
        model: "glm-4.5v"
      },
      openrouter: {
        endpoint: "https://openrouter.ai/api/v1/chat/completions",
        model: "google/gemini-2.5-pro"
      }
    };

    try {
      const cfg = JSON.parse(localStorage.getItem(API_KEY_STORAGE) || "null");
      if (cfg) {
        selProvider.value = cfg.provider || "qwen";
        inpEndpoint.value = cfg.endpoint || presets.qwen.endpoint;
        inpModel.value = cfg.model || presets.qwen.model;
        inpKey.value = cfg.key || "";
      } else {
        inpEndpoint.value = presets.qwen.endpoint;
        inpModel.value = presets.qwen.model;
      }
    } catch (_) {
      inpEndpoint.value = presets.qwen.endpoint;
      inpModel.value = presets.qwen.model;
    }

    selProvider.addEventListener("change", () => {
      const p = presets[selProvider.value];
      if (p) {
        inpEndpoint.value = p.endpoint;
        inpModel.value = p.model;
      }
    });

    document.getElementById("btnApiModal").addEventListener("click", () => modal.classList.add("open"));
    document.getElementById("btnCloseApi").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    document.getElementById("btnRunVlm").addEventListener("click", async () => {
      const key = inpKey.value.trim();
      const file = document.getElementById("inpApiVideo").files[0];
      localStorage.setItem(
        API_KEY_STORAGE,
        JSON.stringify({
          provider: selProvider.value,
          endpoint: inpEndpoint.value.trim(),
          model: inpModel.value.trim(),
          key
        })
      );
      if (!key) {
        outBox.style.display = "block";
        outBox.textContent = state.lang === "en" ? "Please paste your API key first." : "请先填入你的 API Key。";
        return;
      }
      if (!file) {
        outBox.style.display = "block";
        outBox.textContent = state.lang === "en" ? "Please select a short local video (≤15s)." : "请先选择一段本地短视频（≤15秒）。";
        return;
      }
      outBox.style.display = "block";
      outBox.textContent = state.lang === "en" ? "Extracting 6 keyframes and calling VLM..." : "正在浏览器端抽帧并调用多模态模型...";

      try {
        const frames = await extractKeyframesFromFile(file, 6);
        const promptText =
          state.lang === "en"
            ? "You are Little Signals, a warm non-diagnostic early communication reflection assistant (Hanen/ESDM/SCERTS). Never diagnose. Based on these sequential keyframes from a 10-15s parent-child exchange: 1) Note 1-2 subtle non-verbal cues. 2) Offer 3 plain-language side-by-side interpretations (Requesting, Social Interaction, Sensory/Emotional Regulation). 3) Ask 1 gentle question 'What happened earlier?' to invite private family context."
            : "你是 Little Signals 早期沟通反思助手（基于 Hanen/ESDM/SCERTS，绝不做医疗诊断）。请根据这组 10–15 秒亲子互动关键帧：1）指出 1–2 个细微非语言线索；2）用温暖大白话给出 3 个并排可能解读（分别对应提要求、社交互动、情绪/感官调节）；3）提出 1 个温和反问“之前发生了什么？”邀请家长补充家庭隐性记忆。";

        const content = [{ type: "text", text: promptText }].concat(
          frames.map((dataUrl) => ({ type: "image_url", image_url: { url: dataUrl } }))
        );

        const resp = await fetch(inpEndpoint.value.trim(), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + key
          },
          body: JSON.stringify({
            model: inpModel.value.trim(),
            messages: [{ role: "user", content }],
            temperature: 0.4
          })
        });
        const json = await resp.json();
        if (!resp.ok) {
          throw new Error(json.error?.message || JSON.stringify(json));
        }
        outBox.textContent = json.choices?.[0]?.message?.content || JSON.stringify(json, null, 2);
      } catch (err) {
        outBox.textContent =
          (state.lang === "en" ? "Request error (may be browser CORS or key limit): " : "调用出错（可能是浏览器跨域 CORS 或 Key 限制）：") +
          err.message;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupEvents();
    renderAll();
  });
})();
