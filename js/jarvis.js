/* ============================================================
   J.A.R.V.I.S – Just A Rather Very Intelligent System
   JavaScript Core – Firefox Optimized
   Autor: capo0202 | 2026
   ============================================================ */

"use strict";

// ── Typing Animation ──────────────────────────────────────────
const phrases = [
  "Dein KI-Assistent für Firefox.",
  "Immer bereit. Immer intelligent.",
  "Frag mich alles – ich helfe dir.",
  "Künstliche Intelligenz, direkt im Browser.",
  "Just A Rather Very Intelligent System.",
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const el = document.getElementById("typingText");
  if (!el) return;
  const current = phrases[phraseIndex];

  if (isDeleting) {
    el.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typeEffect, 400);
      return;
    }
  } else {
    el.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? 50 : 80);
}

// ── Particles ──────────────────────────────────────────────────
function createParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  const count = 40;
  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    const size = Math.random() * 3 + 1;
    Object.assign(p.style, {
      position: "absolute",
      width: size + "px",
      height: size + "px",
      borderRadius: "50%",
      background: Math.random() > 0.5 ? "rgba(0,212,255,0.6)" : "rgba(124,58,237,0.6)",
      left: Math.random() * 100 + "%",
      top: Math.random() * 100 + "%",
      animation: `float-particle ${6 + Math.random() * 10}s ease-in-out infinite`,
      animationDelay: Math.random() * 6 + "s",
      filter: "blur(1px)",
    });
    container.appendChild(p);
  }

  const style = document.createElement("style");
  style.textContent = `
    @keyframes float-particle {
      0%,100% { transform: translateY(0) translateX(0); opacity: 0.3; }
      25% { transform: translateY(-30px) translateX(15px); opacity: 0.8; }
      50% { transform: translateY(-60px) translateX(-10px); opacity: 0.4; }
      75% { transform: translateY(-30px) translateX(20px); opacity: 0.7; }
    }
  `;
  document.head.appendChild(style);
}

// ── Chat System ────────────────────────────────────────────────
const jarvisResponses = {
  greet: [
    "Hallo! Wie kann ich dir heute helfen? 👋",
    "Hey! Schön, dass du da bist. Was möchtest du wissen?",
    "Guten Tag! Ich bin bereit – stell mir deine Frage.",
  ],
  help: [
    "Ich kann dir bei vielen Dingen helfen: Fragen beantworten, Texte analysieren, Code erklären und vieles mehr!",
    "Meine Fähigkeiten umfassen: Chat, Textanalyse, Code-Hilfe, Übersetzungen und mehr. Was brauchst du?",
  ],
  code: [
    "Kein Problem! Zeig mir deinen Code und ich helfe dir dabei. Was ist die Programmiersprache?",
    "Code-Unterstützung – meine Stärke! Schreib mir was du brauchst.",
  ],
  firefox: [
    "Ich bin speziell für Firefox optimiert und nutze die Firefox Web Speech API für Spracheingabe. 🦊",
    "Firefox ist mein Zuhause! Hier laufe ich am schnellsten und effizientesten.",
  ],
  default: [
    "Interessante Frage! Ich arbeite gerade daran, dir die beste Antwort zu geben. In der Vollversion wäre ich mit einem echten KI-Backend verbunden.",
    "Das ist ein guter Punkt. Als lokal laufender Assistent kann ich dir erste Hilfestellungen geben. Für tiefere Analysen bin ich bald mit einer KI-API verbunden.",
    "Ich verstehe deine Frage. Meine volle Intelligenz entfalte ich mit einer angebundenen KI-API – die Integration ist bereits geplant!",
    "Danke für deine Nachricht! Ich bin noch im Aufbau, werde aber bald mit echter KI-Power ausgestattet. Bleib dran! 🚀",
  ],
};

function getResponse(input) {
  const text = input.toLowerCase().trim();
  if (/hallo|hi|hey|guten|moin|servus/.test(text)) return pick(jarvisResponses.greet);
  if (/hilfe|help|was kannst|fähigkeiten|features/.test(text)) return pick(jarvisResponses.help);
  if (/code|programm|script|javascript|python|bug|fehler/.test(text)) return pick(jarvisResponses.code);
  if (/firefox|browser/.test(text)) return pick(jarvisResponses.firefox);
  return pick(jarvisResponses.default);
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function formatTime() {
  return new Date().toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
}

function appendMessage(text, sender = "jarvis") {
  const chatBox = document.getElementById("chatBox");
  if (!chatBox) return;

  const msg = document.createElement("div");
  msg.className = `chat-message ${sender}`;

  const avatar = document.createElement("div");
  avatar.className = "chat-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = sender === "jarvis" ? "J" : "Du";

  const bubble = document.createElement("div");
  bubble.className = "chat-bubble";
  bubble.innerHTML = `<p>${escapeHtml(text)}</p><span class="chat-time">${formatTime()}</span>`;

  msg.appendChild(avatar);
  msg.appendChild(bubble);
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showTypingIndicator() {
  const chatBox = document.getElementById("chatBox");
  if (!chatBox) return null;

  const indicator = document.createElement("div");
  indicator.className = "chat-message jarvis";
  indicator.id = "typingIndicator";
  indicator.innerHTML = `
    <div class="chat-avatar" aria-hidden="true">J</div>
    <div class="chat-bubble">
      <div class="typing-indicator" aria-label="Jarvis tippt...">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>`;
  chatBox.appendChild(indicator);
  chatBox.scrollTop = chatBox.scrollHeight;
  return indicator;
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function sendMessage() {
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");
  if (!input) return;

  const text = input.value.trim();
  if (!text) return;

  input.value = "";
  input.style.height = "auto";
  sendBtn.disabled = true;

  appendMessage(text, "user");

  const indicator = showTypingIndicator();
  const delay = 800 + Math.random() * 1200;

  await new Promise((r) => setTimeout(r, delay));

  if (indicator) indicator.remove();
  appendMessage(getResponse(text), "jarvis");
  sendBtn.disabled = false;
  input.focus();
}

// ── Voice Input (Firefox Web Speech API) ──────────────────────
function initVoice() {
  const voiceBtn = document.getElementById("voiceBtn");
  const input = document.getElementById("chatInput");
  const speechStatus = document.getElementById("speechStatus");

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    if (speechStatus) {
      speechStatus.textContent = "Nicht verfügbar";
      const card = document.getElementById("status-speech");
      if (card) {
        const dot = card.querySelector(".status-indicator");
        if (dot) { dot.classList.remove("checking"); dot.classList.add("offline"); }
      }
    }
    if (voiceBtn) voiceBtn.title = "Spracheingabe nicht unterstützt";
    return;
  }

  if (speechStatus) speechStatus.textContent = "Bereit";
  const card = document.getElementById("status-speech");
  if (card) {
    const dot = card.querySelector(".status-indicator");
    if (dot) { dot.classList.remove("checking"); dot.classList.add("online"); }
  }

  if (!voiceBtn) return;

  const recognition = new SpeechRecognition();
  recognition.lang = "de-DE";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  let listening = false;

  voiceBtn.addEventListener("click", () => {
    if (listening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  });

  recognition.addEventListener("start", () => {
    listening = true;
    voiceBtn.classList.add("recording");
    voiceBtn.title = "Aufnahme läuft – klicken zum Stoppen";
  });

  recognition.addEventListener("end", () => {
    listening = false;
    voiceBtn.classList.remove("recording");
    voiceBtn.title = "Spracheingabe";
  });

  recognition.addEventListener("result", (e) => {
    const transcript = e.results[0][0].transcript;
    if (input) {
      input.value = transcript;
      autoResize(input);
    }
  });

  recognition.addEventListener("error", (e) => {
    console.warn("Spracherkennung Fehler:", e.error);
    listening = false;
    voiceBtn.classList.remove("recording");
  });
}

// ── Auto-resize textarea ───────────────────────────────────────
function autoResize(el) {
  el.style.height = "auto";
  el.style.height = Math.min(el.scrollHeight, 120) + "px";
}

// ── Memory Status ──────────────────────────────────────────────
function updateMemoryStatus() {
  const el = document.getElementById("memoryUsage");
  if (!el) return;
  try {
    const used = JSON.stringify(sessionStorage).length;
    el.textContent = used < 1024 ? used + " B" : (used / 1024).toFixed(1) + " KB";
  } catch {
    el.textContent = "0 KB";
  }
}

// ── Init ───────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  // Typing
  setTimeout(typeEffect, 500);

  // Particles
  createParticles();

  // Chat send button
  const sendBtn = document.getElementById("sendBtn");
  if (sendBtn) sendBtn.addEventListener("click", sendMessage);

  // Chat input keyboard
  const input = document.getElementById("chatInput");
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
    input.addEventListener("input", () => autoResize(input));
  }

  // Voice
  initVoice();

  // Memory
  updateMemoryStatus();
  setInterval(updateMemoryStatus, 5000);

  // Intersection Observer for scroll animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".feature-card, .info-card, .status-card").forEach((el) => {
    Object.assign(el.style, { opacity: "0", transform: "translateY(20px)", transition: "opacity 0.5s ease, transform 0.5s ease" });
    observer.observe(el);
  });
});
