// =========================================================
// script.js - Frontend logic for Scam Shield
// Sections: 1 Text (English/Tamil) | 2 Sample messages | 3 Find elements
//           4 Language switch | 5 Small helpers | 6 Check message (API call)
//           7 Show result | 8 Buttons and events
// =========================================================

// ---------- 1. TEXT IN BOTH LANGUAGES ----------
// Keys match data-i18n="..." in index.html
const TEXT = {
  en: {
    heroTitle: "Got a suspicious message? Check it before you click.",
    heroSub: "Paste any SMS, WhatsApp or email text. We tell you if it looks like a scam, and what to do next.",
    inputLabel: "Paste the message here",
    inputPlaceholder: "Example: Your SBI account will be blocked today. Update KYC now: http://sbi-kyc-update.xyz",
    clearBtn: "Clear",
    checkBtn: "Check message",
    samplesTitle: "No message handy? Try an example:",
    sampleKyc: "Bank KYC",
    sampleLottery: "Lottery prize",
    sampleJob: "Fake job offer",
    sampleSafe: "Normal message",
    loadingText: "Checking the message...",
    resultLabel: "Result",
    riskCaption: "risk",
    reasonsTitle: "Why we think so",
    nextTitle: "What you should do",
    helplineText: "Already lost money? Call the cyber crime helpline 1930 right away, or report at cybercrime.gov.in.",
    copyBtn: "Copy result",
    copiedBtn: "Copied!",
    againBtn: "Check another message",
    howTitle: "How it works",
    how1: "Paste the message you received.",
    how2: "AI looks for scam patterns like fake urgency, suspicious links and requests for money or OTP.",
    how3: "You get a risk score, the reasons, and clear next steps.",
    disclaimer: "Scam Shield gives an AI-based estimate, not a guarantee. Never share OTP, PIN or passwords with anyone.",
    // Used only by JavaScript
    verdictSafe: "Looks safe",
    verdictSuspicious: "Suspicious",
    verdictScam: "Likely a scam",
    errEmpty: "Please paste a message first.",
    errNetwork: "Could not reach the server. Check your internet and try again.",
    errGeneric: "Something went wrong. Please try again.",
    errTimeout: "This is taking too long. Please try again.",
    copyHeading: "Scam Shield result",
    copyReasons: "Why",
    copySteps: "What to do",
  },
  ta: {
    heroTitle: "சந்தேகமான மெசேஜ் வந்ததா? கிளிக் செய்வதற்கு முன் சரிபாருங்கள்.",
    heroSub: "SMS, WhatsApp அல்லது email மெசேஜை இங்கே paste செய்யுங்கள். அது மோசடியா என்றும், அடுத்து என்ன செய்வது என்றும் சொல்கிறோம்.",
    inputLabel: "மெசேஜை இங்கே paste செய்யுங்கள்",
    inputPlaceholder: "உதாரணம்: உங்கள் SBI கணக்கு இன்று முடக்கப்படும். உடனே KYC புதுப்பிக்கவும்: http://sbi-kyc-update.xyz",
    clearBtn: "அழி",
    checkBtn: "சரிபார்",
    samplesTitle: "மெசேஜ் இல்லையா? உதாரணம் முயற்சிக்கவும்:",
    sampleKyc: "வங்கி KYC",
    sampleLottery: "லாட்டரி பரிசு",
    sampleJob: "போலி வேலை வாய்ப்பு",
    sampleSafe: "சாதாரண மெசேஜ்",
    loadingText: "மெசேஜை சரிபார்க்கிறோம்...",
    resultLabel: "முடிவு",
    riskCaption: "ஆபத்து",
    reasonsTitle: "ஏன் இப்படி சொல்கிறோம்",
    nextTitle: "நீங்கள் என்ன செய்ய வேண்டும்",
    helplineText: "ஏற்கனவே பணம் இழந்துவிட்டீர்களா? உடனே சைபர் கிரைம் உதவி எண் 1930 ஐ அழைக்கவும், அல்லது cybercrime.gov.in இல் புகார் செய்யவும்.",
    copyBtn: "முடிவை நகலெடு",
    copiedBtn: "நகலெடுக்கப்பட்டது!",
    againBtn: "வேறு மெசேஜை சரிபார்",
    howTitle: "இது எப்படி வேலை செய்கிறது",
    how1: "உங்களுக்கு வந்த மெசேஜை paste செய்யுங்கள்.",
    how2: "போலி அவசரம், சந்தேகமான லிங்க், பணம் அல்லது OTP கேட்பது போன்ற மோசடி அறிகுறிகளை AI தேடுகிறது.",
    how3: "ஆபத்து மதிப்பெண், காரணங்கள், அடுத்த படிகள் கிடைக்கும்.",
    disclaimer: "Scam Shield தருவது AI அடிப்படையிலான மதிப்பீடு, உத்தரவாதம் அல்ல. OTP, PIN, கடவுச்சொல்லை யாரிடமும் பகிராதீர்கள்.",
    verdictSafe: "பாதுகாப்பானது",
    verdictSuspicious: "சந்தேகத்திற்குரியது",
    verdictScam: "மோசடியாக இருக்கலாம்",
    errEmpty: "முதலில் ஒரு மெசேஜை paste செய்யுங்கள்.",
    errNetwork: "சர்வரை அடைய முடியவில்லை. இணைய இணைப்பை சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
    errGeneric: "ஏதோ தவறு நடந்தது. மீண்டும் முயற்சிக்கவும்.",
    errTimeout: "அதிக நேரம் ஆகிறது. மீண்டும் முயற்சிக்கவும்.",
    copyHeading: "Scam Shield முடிவு",
    copyReasons: "காரணங்கள்",
    copySteps: "செய்ய வேண்டியவை",
  },
};

// ---------- 2. SAMPLE MESSAGES (for demo) ----------
const SAMPLES = {
  en: {
    kyc: "Dear customer, your SBI account will be BLOCKED today. Update your KYC immediately: http://sbi-kyc-update.xyz and enter your OTP to avoid suspension.",
    lottery: "Congratulations! You have won Rs 25,00,000 in the KBC Lucky Draw. To claim your prize, pay Rs 4,999 processing fee to UPI id kbc.claim@upi and share your bank details on WhatsApp.",
    job: "Work from home! Earn Rs 5,000 daily by liking YouTube videos. No experience needed. Pay Rs 999 registration fee and join our Telegram group now: t.me/easyearn2026",
    safe: "Hi Ravi, your appointment at the dental clinic is confirmed for tomorrow at 5 PM. Please reply if you need to reschedule. Thank you.",
  },
  ta: {
    kyc: "அன்பார்ந்த வாடிக்கையாளரே, உங்கள் SBI கணக்கு இன்று முடக்கப்படும். உடனே KYC புதுப்பிக்கவும்: http://sbi-kyc-update.xyz மற்றும் OTP ஐ உள்ளிடவும்.",
    lottery: "வாழ்த்துகள்! KBC லக்கி டிராவில் ரூ 25,00,000 வென்றுள்ளீர்கள். பரிசைப் பெற ரூ 4,999 செயலாக்கக் கட்டணத்தை kbc.claim@upi க்கு செலுத்தி, வங்கி விவரங்களை WhatsApp இல் அனுப்பவும்.",
    job: "வீட்டிலிருந்தே வேலை! YouTube வீடியோக்களுக்கு லைக் செய்து தினமும் ரூ 5,000 சம்பாதியுங்கள். அனுபவம் தேவையில்லை. ரூ 999 பதிவுக் கட்டணம் செலுத்தி Telegram குழுவில் சேருங்கள்: t.me/easyearn2026",
    safe: "வணக்கம் ரவி, நாளை மாலை 5 மணிக்கு பல் மருத்துவமனையில் உங்கள் அப்பாயிண்ட்மெண்ட் உறுதி செய்யப்பட்டுள்ளது. நேரம் மாற்ற வேண்டுமெனில் பதில் அனுப்பவும். நன்றி.",
  },
};

// ---------- 3. FIND ELEMENTS (ids from index.html) ----------
const $ = (id) => document.getElementById(id);

const input = $("message-input");
const charCount = $("char-count");
const checkBtn = $("check-btn");
const clearBtn = $("clear-btn");
const loadingBox = $("loading");
const errorBox = $("error-box");
const errorText = $("error-text");
const resultBox = $("result");
const verdictTitle = $("verdict-title");
const scoreValue = $("score-value");
const meterFill = $("meter-fill");
const summaryEl = $("summary");
const reasonsList = $("reasons-list");
const stepsList = $("steps-list");
const copyBtn = $("copy-btn");
const againBtn = $("again-btn");
const langEn = $("lang-en");
const langTa = $("lang-ta");

// ---------- 4. LANGUAGE SWITCH ----------
let currentLang = "en";
let lastResult = null; // last AI result, used for "Copy result"
let lastMessage = ""; // last message checked, used when language changes

function t(key) {
  return TEXT[currentLang][key] || key;
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  // Replace all texts marked with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  // Replace placeholder text
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  langEn.classList.toggle("active", lang === "en");
  langTa.classList.toggle("active", lang === "ta");

  // Result labels are set by JS, so refresh them too
  if (lastResult) {
    verdictTitle.textContent = verdictLabel(lastResult.verdict);
  }

  // Remember the choice (safe even if the browser blocks storage)
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {}
}

function verdictLabel(verdict) {
  if (verdict === "scam") return t("verdictScam");
  if (verdict === "suspicious") return t("verdictSuspicious");
  return t("verdictSafe");
}

// ---------- 5. SMALL HELPERS ----------
function showError(message) {
  errorText.textContent = message;
  errorBox.hidden = false;
}

function hideError() {
  errorBox.hidden = true;
}

function setLoading(isLoading) {
  loadingBox.hidden = !isLoading;
  checkBtn.disabled = isLoading; // stops double clicks
}

// Fill a <ul> with items. textContent is used so nothing can inject HTML.
function fillList(ul, items) {
  ul.innerHTML = "";
  items.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    ul.appendChild(li);
  });
}

// ---------- 6. CHECK MESSAGE (calls /api/check) ----------
async function checkMessage() {
  const message = input.value.trim();

  hideError();

  if (!message) {
    showError(t("errEmpty"));
    return;
  }

  resultBox.hidden = true;
  setLoading(true);
  lastMessage = message;

  // Stop waiting after 30 seconds
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch("/api/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, lang: currentLang }),
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      showError(data.error || t("errGeneric"));
      return;
    }

    showResult(data);
  } catch (err) {
    showError(err.name === "AbortError" ? t("errTimeout") : t("errNetwork"));
  } finally {
    clearTimeout(timer);
    setLoading(false);
  }
}

// ---------- 7. SHOW RESULT ----------
function showResult(data) {
  lastResult = data;

  // Color class: safe / suspicious / scam (style.css handles the colors)
  resultBox.classList.remove("safe", "suspicious", "scam");
  resultBox.classList.add(data.verdict);

  verdictTitle.textContent = verdictLabel(data.verdict);
  scoreValue.textContent = data.riskScore;
  summaryEl.textContent = data.summary;
  fillList(reasonsList, data.reasons);
  fillList(stepsList, data.nextSteps);

  resultBox.hidden = false;

  // Animate the risk bar: start from 0, then grow
  meterFill.style.width = "0%";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      meterFill.style.width = data.riskScore + "%";
    });
  });

  resultBox.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ---------- 8. BUTTONS AND EVENTS ----------

// Character counter
function updateCount() {
  charCount.textContent = input.value.length + " / " + input.maxLength;
}
input.addEventListener("input", updateCount);

// Check button, and Ctrl+Enter inside the textbox
checkBtn.addEventListener("click", checkMessage);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) checkMessage();
});

// Clear button
clearBtn.addEventListener("click", () => {
  input.value = "";
  updateCount();
  hideError();
  resultBox.hidden = true;
  lastResult = null;
  input.focus();
});

// Sample chips: fill the textbox with a demo message
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    input.value = SAMPLES[currentLang][chip.dataset.sample];
    updateCount();
    hideError();
    input.focus();
  });
});

// "Check another message"
againBtn.addEventListener("click", () => {
  resultBox.hidden = true;
  lastResult = null;
  input.value = "";
  updateCount();
  window.scrollTo({ top: 0, behavior: "smooth" });
  input.focus();
});

// Copy result
copyBtn.addEventListener("click", async () => {
  if (!lastResult) return;

  const r = lastResult;
  const text = [
    `${t("copyHeading")}: ${verdictLabel(r.verdict)} (${r.riskScore}%)`,
    r.summary,
    "",
    `${t("copyReasons")}:`,
    ...r.reasons.map((x) => "- " + x),
    "",
    `${t("copySteps")}:`,
    ...r.nextSteps.map((x) => "- " + x),
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = t("copiedBtn");
    setTimeout(() => (copyBtn.textContent = t("copyBtn")), 1800);
  } catch (e) {
    showError(t("errGeneric"));
  }
});

// Language buttons.
// If a result is already on screen, check the same message again in the new language.
function switchLanguage(lang) {
  if (lang === currentLang) return;
  applyLanguage(lang);

  if (lastResult && lastMessage) {
    input.value = lastMessage;
    updateCount();
    checkMessage();
  }
}
langEn.addEventListener("click", () => switchLanguage("en"));
langTa.addEventListener("click", () => switchLanguage("ta"));

// ---------- START ----------
(function init() {
  let saved = "en";
  try {
    saved = localStorage.getItem("lang") || "en";
  } catch (e) {}
  applyLanguage(saved === "ta" ? "ta" : "en");
  updateCount();
})();