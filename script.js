// ==========================================================================
// INTJ-T // Systems & Shipped Builds Engine
// Canvas Particle Matrix, Interactive Projects Terminal, Web Audio, I18n
// ==========================================================================

/* --------------------------------------------------------------------------
   1. TRANSLATIONS (UZ / EN) — INTJ-T & Shipped Builds Only
   -------------------------------------------------------------------------- */
const i18n = {
  uz: {
    unit_status: "INTJ-T // ARCHITECT",
    hero_manifesto: "INTJ-T xarakteriga mos yondashuv: ortiqcha so'zsiz, faqat sovuqqon mantiq, aniq tizimlar va amalda ishlaydigan mahsulotlar.",
    val_method: "Mantiq • Tizimlar • Tayyor Mahsulotlar",

    badge_projects: "YARATILGAN LOYIHALAR",
    archicheck_desc: "Arxitektorlar, restavratorlar va smetachilar uchun noldan qurilgan yirik production SaaS ekotizimi (archicheck.uz). PDF/DXF loyiha chizmalarini ShNK/QMQ normalari bo'yicha AI ekspertiza qiladi va ShaffofQurilish e'tirozlariga rasmiy Word (.docx) javob yozadi. Xataba 3D Studio 11 ta muhandislik bo'limini (m/mm aniq o'lchovlar, Ravoq, Balxi 3D yuza integrali, Gumbaz, Tom, Zinapoya, Qiyshiq Obmer, Poydevor+Podushka, Vassa/Kolonna+Rezba), fotorealistik AI 3D Render (FLUX.2), AutoCAD DXF / Defekt Akt eksporti va @archicheckultrabot ni birlashtiradi.",
    uzkb_desc: "2026-yilgi rasmiy yangi o'zbek lotin alifbosi (Ö, Ğ, Ş, Ç) uchun 100% oflayn, 0.4 ms tezlikdagi ko'p platformali klaviatura ekotizimi (macOS Universal, Windows 64-bit, Android 7–16 APK). Ichida omonim himoyali Avto-Ö/Ğ aniqlash, O(1) SymSpell avto-imlo, 18 semantik guruhli ona tili vergul/tinish belgilari motori, inglizcha IT so'zlar himoyasi va shaxsiy qisqartmalar mavjud.",
    fikr_bot_desc: "Hardened AWS Lightsail (512 MB, UFW + SSH + kunlik online SQLite backup) serverida 24/7 ishlovchi, 1,486 hujjatlik Hybrid RAG (Vector + FTS5, 2,726 chunk) va uzoq muddatli xotiraga ega avtonom AI tizim. Har hafta +10% o'sadigan adaptiv ingliz tili mashqi, Gemini Native TTS (48kHz Opus) orqali o'zbekcha-inglizcha fluent golos va 2–3 daqiqalik shaxsiy audio-podkast, Telethon MTProto orqali Telegram kanallar auditi, «Shadow Mirror» (so'z vs amal auditi), «Chief of Staff» ochiq va'dalar radari, «3 Ustoz Kengashi» (30 kunlik qaror jurnali), «Fikr Ovchisi» blog konveyeri, VIP/eslatmalar va production server uchun 24/7 Auto-Heal qorovul tizimini birlashtiradi.",
    noor_os_desc: "macOS tizimi uchun ovozli va kompyuterni mustaqil boshqara oladigan Desktop AI agenti. Vosk lokal uyg'onish modeli («Nur»), o'zbekcha nutq (Edge-TTS), biometrik Speaker ID, Accessibility Tree orqali boshqarish, Vision OCR vizual xotirasi va Sokratik tahlil tizimi bilan jihozlangan.",
    noor_bot_desc: "100+ tilda kontekst va slengni tushunuvchi 24/7 multimodal Telegram AI tarjimon (@TarjimonAiBot). Matn, ovozli xabar (Voice), rasm/skrinshot, stiker, GIF va video (20 MB gacha) hamda PDF kitob/hujjatlarni tarjima qiladi; jonli neyron talaffuz (Edge-TTS), istalgan chatda Inline rejim (@TarjimonAiBot), tezkor til almashtirish va ko'p qatlamli Gemini AI + zaxira motorlar bilan ishlaydi.",

    term_header_label: "LOYIHALAR TERMINALI",
    quick_cmds_label: "Buyruqlar:",

    uplink_header_label: "JONLI LOYIHALAR",
    uplink_archicheck: "Platformani ochish",
    uplink_kb: "Yuklab olish sahifasi",
    uplink_repos: "Repozitoriylarni ko'rish",
    footer_all_rights: "Faqat yaratilgan tizimlar."
  },
  en: {
    unit_status: "INTJ-T // ARCHITECT",
    hero_manifesto: "Aligned with the INTJ-T archetype: zero personal fluff — only cold logic, structured systems, and working products.",
    val_method: "Logic • Systems • Shipped Builds",

    badge_projects: "SHIPPED PROJECTS",
    archicheck_desc: "Full-scale production SaaS ecosystem (archicheck.uz, 71K+ LOC) built for architects, heritage restorers, and cost estimators. Performs AI compliance audits of PDF/DXF drawings against ShNK/QMQ norms and drafts official Word (.docx) responses. Includes Xataba 3D Studio with 11 engineering modules (m/mm precision, Arches, 3D Balxi Vault integrals, Domes, Roofs, Stairs, Oblique Surveys, Foundations, Vassa/Columns+Carving), photorealistic AI 3D Renders (FLUX.2), AutoCAD DXF / Defect Act export, and @archicheckultrabot.",
    uzkb_desc: "100% offline, 0.4 ms multi-platform keyboard ecosystem for the official 2026 Uzbek Latin alphabet (Ö, Ğ, Ş, Ç) across macOS Universal (Swift), Windows 64-bit (Win32 C++17), and Android 7–16 (Native Java APK). Features homograph-safe Auto-Ö/Ğ, O(1) SymSpell autocorrect, 18-group semantic Uzbek grammar punctuation, English tech-word protection, and local snippets.",
    fikr_bot_desc: "24/7 autonomous AI Chief of Staff & Bilingual Mentor running on a hardened 512 MB AWS Lightsail VPS (UFW + SSH key-only + daily online SQLite backups), powered by a 1,486-document Hybrid RAG (Vector + FTS5, 2,726 chunks) and long-term memory. Combines an Adaptive Weekly English Coach (+10%/week), fluent Uzbek+English Gemini Native TTS (48kHz Opus) voice replies & multi-segment personal audio podcasts, Telethon MTProto channel auditing & confirmed messaging with a hard privacy shield, 'Shadow Mirror' weekly behavioral audit, 'Chief of Staff' open-loops radar, '3-Mentor Boardroom' with 30-day decision check-ins, 'Thought Hunter' blog pipeline, smart reminders/VIP alerts, and a 24/7 self-healing production server watchdog.",
    noor_os_desc: "Autonomous voice and OS-controlling desktop AI agent for macOS (Electron + Python + Swift C-FFI). Features local voice wake ('Noor'), biometric Speaker ID, Accessibility background automation, Vision OCR visual memory, and Socratic analysis.",
    noor_bot_desc: "24/7 multimodal Telegram AI translator (@TarjimonAiBot) built for context, idioms, and slang across 100+ languages. Translates text, voice messages, images/screenshots, stickers, GIFs & videos (up to 20 MB), and PDF books/documents — with neural Edge-TTS pronunciation, universal Inline Mode, one-tap language switching, and multi-layer Gemini AI fallback.",

    term_header_label: "PROJECTS TERMINAL",
    quick_cmds_label: "Directives:",

    uplink_header_label: "LIVE SYSTEMS",
    uplink_archicheck: "Launch Platform",
    uplink_kb: "Download Page",
    uplink_repos: "Explore Repositories",
    footer_all_rights: "Systems & builds only."
  }
};

let currentLang = localStorage.getItem('intj_lang') || 'uz';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('intj_lang', lang);
  document.documentElement.lang = lang;

  const label = document.getElementById('lang-label');
  if (label) label.textContent = lang.toUpperCase();

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang] && i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });
}

/* --------------------------------------------------------------------------
   2. SYNTHESIZED AUDIO FX (Web Audio API)
   -------------------------------------------------------------------------- */
let audioCtx = null;
let soundEnabled = true;

function playCyberBlip(freq = 800, type = 'sine', duration = 0.05) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.4, audioCtx.currentTime + duration);

    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {
    // Audio safe fallback
  }
}

/* --------------------------------------------------------------------------
   3. TYPEWRITER EFFECT (INTJ-T & Builds Only)
   -------------------------------------------------------------------------- */
const phrasesUz = [
  "INTJ-T • Tizimli Fikrlash va Natija",
  "ArchiCheck & Xataba 3D Studio (71K+ LOC)",
  "UzKlaviatura v6.0 — Mac · Windows · Android",
  "Noor AI — 24/7 Chief of Staff & Hybrid RAG",
  "Noor — macOS Desktop AI Agent & Tarjimon Bot"
];

const phrasesEn = [
  "INTJ-T • Cold Logic & Systems Architecture",
  "ArchiCheck & Xataba 3D Studio (71K+ LOC)",
  "UzKlaviatura v6.0 — Mac · Windows · Android",
  "Noor AI — 24/7 Chief of Staff & Hybrid RAG",
  "Noor — macOS Desktop AI Agent & Translator Bot"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 52;
const pauseDelay = 1800;

function typeWriterTick() {
  const list = currentLang === 'en' ? phrasesEn : phrasesUz;
  const currentPhrase = list[phraseIndex % list.length];
  const typingEl = document.getElementById('typing-text');
  if (!typingEl) return;

  if (isDeleting) {
    charIndex--;
    typingEl.textContent = currentPhrase.substring(0, charIndex);
  } else {
    charIndex++;
    typingEl.textContent = currentPhrase.substring(0, charIndex);
  }

  let delay = typingSpeed;
  if (!isDeleting && charIndex === currentPhrase.length) {
    delay = pauseDelay;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex++;
    delay = 350;
  }

  setTimeout(typeWriterTick, delay);
}

/* --------------------------------------------------------------------------
   4. TELEMETRY CLOCK (UTC+5)
   -------------------------------------------------------------------------- */
function updateClock() {
  const clockEl = document.getElementById('clock-display');
  if (!clockEl) return;
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const localDate = new Date(utc + (3600000 * 5));

  const h = String(localDate.getHours()).padStart(2, '0');
  const m = String(localDate.getMinutes()).padStart(2, '0');
  const s = String(localDate.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${h}:${m}:${s}`;
}

/* --------------------------------------------------------------------------
   5. INTERACTIVE PROJECTS TERMINAL (ZERO PERSONAL INFO)
   -------------------------------------------------------------------------- */
const terminalResponses = {
  uz: {
    archicheck: "🏛️ ARCHICHECK & XATABA 3D STUDIO (https://archicheck.uz):\n• Holati: Production LIVE (71,000+ qator kod)\n• Arxitektura: FastAPI + Python + Three.js PBR 3D + Gemini Vision + FLUX.2 AI Render\n• AI Ekspertiza: PDF/DXF chizmalarni ShNK/QMQ normalari bo'yicha tekshirish va ShaffofQurilish uchun rasmiy Word (.docx) javob\n• Xataba 3D Studio: 11 ta muhandislik bo'limi (m/mm), AutoCAD DXF, Defekt Akt (.docx), AI 3D Render va @archicheckultrabot.",
    klaviatura: "⌨️ UZKLAVIATURA v6.0 (https://archicheck.uz/klaviatura):\n• 2026 rasmiy o'zbek lotin alifbosi: Ö, Ğ, Ş, Ç\n• 100% oflayn, ~0.4 ms tezlik, 0 AI token\n• Avto-Ö/Ğ (omonim himoyasi), O(1) SymSpell avto-imlo, 18 semantik guruhli ona tili tinish belgilari va inglizcha IT so'zlar himoyasi\n• Platformalar: macOS Universal (Swift), Windows 64-bit (Win32 C++17), Android 7–16 (Native Java APK).",
    fikr_bot: "⚡ NOOR AI — 24/7 CHIEF OF STAFF & HYBRID RAG AGENT:\n• Hardened AWS Lightsail (512 MB, UFW + SSH key-only + daily online SQLite backup)\n• 1,486 hujjatlik Hybrid RAG (Vector + FTS5, 2,726 chunk) + shaxsiy xotira\n• Adaptiv Ingliz Tili Mashqi (har hafta +10% + tushunishga qarab moslashish)\n• Gemini Native TTS (48kHz Opus) — o'zbekcha+inglizcha fluent golos & shaxsiy audio-podkast\n• Telethon MTProto + Hard Privacy Shield: kanallar auditi, /briefing, Shadow Mirror, Chief of Staff ochiq va'dalar radari\n• 3 Ustoz Kengashi (/decide + 30 kunlik sinov), Fikr Ovchisi (/fikr), eslatmalar/VIP va 24/7 Server Auto-Heal Qorovul.",
    noor_agent: "🧠 NOOR — macOS Desktop AI Agent:\n• Electron + Python + Swift C-FFI\n• Vosk lokal ovozli uyg'onish ('Nur'), biometrik Speaker ID\n• Accessibility orqali OS boshqaruvi, Vision OCR xotira va Sokratik tahlil.",
    tarjimon_bot: "🌐 TARJIMON AI (@TarjimonAiBot — https://t.me/TarjimonAiBot):\n• Status: LIVE 24/7 (Render Webhook + cloud DB sync)\n• 100+ til: matn, sleng, voice, rasm, stiker, GIF/video (20 MB gacha) va PDF kitob/hujjat tahlili\n• Jonli talaffuz (Edge-TTS), 1-bosishda til o'girish va barcha chatlarda Inline rejim (@TarjimonAiBot).",
    intj: "♟️ INTJ-T (Turbulent Architect):\n• Ortiqcha shaxsiy tafsilotlar va balandparvoz gaplarsiz\n• Faqat mantiq, tizimli arxitektura va real ishlaydigan mahsulotlar.",
    help: "📋 MAVJUD BUYRUQLAR:\n• archicheck    - ArchiCheck & Xataba 3D Studio (SaaS)\n• klaviatura    - UzKlaviatura v6.0 (Mac / Win / Android)\n• fikr_bot      - Shaxsiy RAG & Debat Telegram agenti\n• noor_agent    - Noor macOS Desktop AI agenti\n• tarjimon_bot  - @TarjimonAiBot (multimodal AI translator)\n• intj          - INTJ-T yondashuvi\n• clear         - Ekranni tozalash"
  },
  en: {
    archicheck: "🏛️ ARCHICHECK & XATABA 3D STUDIO (https://archicheck.uz):\n• Status: LIVE in Production (71,000+ LOC)\n• Stack: FastAPI + Python + Three.js PBR 3D + Gemini Vision + FLUX.2 Render\n• AI Compliance: Audits PDF/DXF drawings against ShNK/QMQ norms & generates official Word (.docx) replies\n• Xataba 3D Studio: 11 engineering modules (m/mm), AutoCAD DXF, Defect Act (.docx), AI 3D Render & @archicheckultrabot.",
    klaviatura: "⌨️ UZKLAVIATURA v6.0 (https://archicheck.uz/klaviatura):\n• Official 2026 Uzbek Latin alphabet: Ö, Ğ, Ş, Ç\n• 100% offline, ~0.4 ms latency, zero cloud tokens\n• Homograph-safe Auto-Ö/Ğ, O(1) SymSpell autocorrect, 18-group semantic Uzbek grammar engine & English tech-word protection\n• Targets: macOS Universal (Swift), Windows x64 (Win32 C++17), Android 7–16 (Native Java APK).",
    fikr_bot: "⚡ NOOR AI — 24/7 CHIEF OF STAFF & HYBRID RAG AGENT:\n• Hardened AWS Lightsail (512 MB, UFW + SSH key-only + daily online SQLite backups)\n• 1,486-doc Hybrid RAG (Vector + FTS5, 2,726 chunks) + long-term memory\n• Adaptive Weekly English Coach (+10%/week + live comprehension adaptation)\n• Gemini Native TTS (48kHz Opus) — fluent Uzbek+English voice & personalized audio podcast\n• Telethon MTProto + Hard Privacy Shield: channel audit, /briefing, Shadow Mirror, Chief of Staff open-loops radar\n• 3-Mentor Boardroom (/decide + 30-day check-ins), Thought Hunter (/fikr), reminders/VIP & 24/7 Server Auto-Heal Watchdog.",
    noor_agent: "🧠 NOOR — macOS Desktop AI Agent:\n• Electron + Python + Swift C-FFI\n• Local voice-wake ('Noor'), biometric Speaker ID, Accessibility automation & Vision OCR memory.",
    tarjimon_bot: "🌐 TARJIMON AI (@TarjimonAiBot — https://t.me/TarjimonAiBot):\n• Status: LIVE 24/7 (Render Webhook + cloud DB sync)\n• 100+ languages: text, slang, voice, images, stickers, GIF/video (up to 20 MB) & PDF book analysis\n• Neural pronunciation (Edge-TTS), one-tap language switching & universal Inline Mode (@TarjimonAiBot).",
    intj: "♟️ INTJ-T (Turbulent Architect):\n• Zero personal noise, zero fluff\n• Pure logic, system design, and shipped products.",
    help: "📋 AVAILABLE DIRECTIVES:\n• archicheck    - ArchiCheck & Xataba 3D Studio (SaaS)\n• klaviatura    - UzKlaviatura v6.0 (Mac / Win / Android)\n• fikr_bot      - Private RAG & Debate Telegram Agent\n• noor_agent    - Noor macOS Desktop AI Agent\n• tarjimon_bot  - @TarjimonAiBot (multimodal AI translator)\n• intj          - INTJ-T archetype\n• clear         - Wipe terminal screen"
  }
};

function handleTerminalCommand(rawCmd) {
  const screen = document.getElementById('terminal-screen');
  if (!screen) return;

  const cmd = rawCmd.trim().toLowerCase();
  playCyberBlip(1200, 'square', 0.04);

  const userRow = document.createElement('div');
  userRow.className = 'term-line user-input-line';
  userRow.innerHTML = `<span class="term-prompt">intj-t:~$</span> <span>${escapeHtml(rawCmd)}</span>`;
  screen.appendChild(userRow);

  if (cmd === 'clear' || cmd === 'cls') {
    screen.innerHTML = '';
    return;
  }

  const dict = currentLang === 'en' ? terminalResponses.en : terminalResponses.uz;
  let replyText = "";

  if (dict[cmd]) {
    replyText = dict[cmd];
  } else if (cmd === 'xataba' || cmd === 'archicheck.uz' || cmd === 'saas') {
    replyText = dict.archicheck;
  } else if (cmd === 'uzklaviatura' || cmd === 'keyboard' || cmd === 'yozuv') {
    replyText = dict.klaviatura;
  } else if (cmd === 'fikr' || cmd === 'rag') {
    replyText = dict.fikr_bot;
  } else if (cmd === 'intj-t' || cmd === 'mbti' || cmd === 'whoami') {
    replyText = dict.intj;
  } else if (cmd === 'noor') {
    replyText = dict.noor_agent;
  } else if (cmd === 'bot') {
    replyText = dict.tarjimon_bot;
  } else {
    replyText = currentLang === 'en'
      ? `Unknown command: '${cmd}'. Type 'help' to list projects.`
      : `Noma'lum buyruq: '${cmd}'. Loyihalar ro'yxati uchun 'help' deb yozing.`;
  }

  const replyRow = document.createElement('div');
  replyRow.className = 'term-line term-reply';
  replyRow.textContent = replyText;
  screen.appendChild(replyRow);

  screen.scrollTop = screen.scrollHeight;
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* --------------------------------------------------------------------------
   6. NEURAL PARTICLE CANVAS
   -------------------------------------------------------------------------- */
function initCyberCanvas() {
  const canvas = document.getElementById('cyber-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(width / 18), 70);

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 1.8 + 1
    });
  }

  let mouse = { x: -1000, y: -1000 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 240, 255, 0.45)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${0.15 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      const mdx = p.x - mouse.x;
      const mdy = p.y - mouse.y;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < 140) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(168, 85, 247, ${0.35 * (1 - mdist / 140)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    requestAnimationFrame(render);
  }
  render();
}

/* --------------------------------------------------------------------------
   INITIALIZATION
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
  typeWriterTick();
  updateClock();
  setInterval(updateClock, 1000);
  initCyberCanvas();

  const langBtn = document.getElementById('lang-btn');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      playCyberBlip(900, 'sine', 0.06);
      const next = currentLang === 'uz' ? 'en' : 'uz';
      setLanguage(next);
    });
  }

  const soundBtn = document.getElementById('sound-btn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      const textEl = soundBtn.querySelector('.hud-btn-text');
      const iconEl = soundBtn.querySelector('.hud-btn-icon');
      if (soundEnabled) {
        textEl.textContent = "SFX: ON";
        iconEl.textContent = "🔊";
        playCyberBlip(1000, 'triangle', 0.08);
      } else {
        textEl.textContent = "SFX: OFF";
        iconEl.textContent = "🔇";
      }
    });
  }

  const termForm = document.getElementById('terminal-form');
  const termInput = document.getElementById('terminal-input');
  if (termForm && termInput) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = termInput.value.trim();
      if (val) {
        handleTerminalCommand(val);
        termInput.value = '';
      }
    });
  }

  document.querySelectorAll('.chip-cmd').forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (cmd) {
        handleTerminalCommand(cmd);
      }
    });
  });

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      playCyberBlip(600, 'sine', 0.02);
    });
  });

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* ==========================================================================
   INTERACTIVE PROJECT MODAL & INSTANT HERO PILLS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('project-modal');
  const cards = Array.from(document.querySelectorAll('.cyber-project-card'));
  if (!modal || !cards.length) return;

  const pmTag = document.getElementById('pm-tag');
  const pmIcon = document.getElementById('pm-icon');
  const pmBadges = document.getElementById('pm-badges');
  const pmTitle = document.getElementById('pm-title');
  const pmDesc = document.getElementById('pm-desc');
  const pmChips = document.getElementById('pm-chips');
  const pmLinks = document.getElementById('pm-links');

  const openModal = (index) => {
    const card = cards[index];
    if (!card) return;
    pmTag.textContent = card.querySelector('.project-card-tag')?.textContent || '';
    pmIcon.textContent = card.querySelector('.p-icon')?.textContent || '';
    pmBadges.innerHTML = card.querySelector('.p-badges')?.innerHTML || '';
    pmTitle.textContent = card.querySelector('.p-title')?.textContent || '';
    pmDesc.textContent = card.querySelector('.p-desc')?.textContent?.trim() || '';
    pmChips.innerHTML = card.querySelector('.p-tech-chips')?.innerHTML || '';
    pmLinks.innerHTML = card.querySelector('.p-links-row')?.innerHTML || '';

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    playCyberBlip(720, 'sine', 0.03);
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  cards.forEach((card, idx) => {
    if (!card.querySelector('.p-card-open-hint')) {
      const hint = document.createElement('div');
      hint.className = 'p-card-open-hint';
      hint.textContent = currentLang === 'en' ? 'Open details ➔' : 'Batafsil ko\'rish ➔';
      card.appendChild(hint);
    }

    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');

    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openModal(idx);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(idx);
      }
    });
  });

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-open-project'), 10);
      openModal(idx);
    });
  });

  modal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
});

/* ==========================================================================
   DARK / LIGHT THEME TOGGLE (Persisted)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const themeBtn = document.getElementById('theme-btn');
  const themeIcon = document.getElementById('theme-icon');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (mode) => {
    if (mode === 'light') {
      html.classList.remove('dark');
      if (themeIcon) themeIcon.textContent = '🌙';
      if (metaTheme) metaTheme.setAttribute('content', '#f5f5f7');
    } else {
      html.classList.add('dark');
      if (themeIcon) themeIcon.textContent = '☀️';
      if (metaTheme) metaTheme.setAttribute('content', '#08090c');
    }
    localStorage.setItem('intj_theme', mode);
  };

  const saved = localStorage.getItem('intj_theme');
  applyTheme(saved === 'light' ? 'light' : 'dark');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = html.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
      playCyberBlip(next === 'light' ? 920 : 540, 'sine', 0.03);
    });
  }
});
