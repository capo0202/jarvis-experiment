# J.A.R.V.I.S — voice assistant UI experiment

> **Status: archived experiment (spring 2026).** One of my first AI-related side projects.
> It is a front-end prototype — the replies are rule-based placeholders, **no language model is connected**.

![Chat view](docs/chat.png)

## What it is

A single-page, sci-fi styled assistant interface built with plain HTML, CSS and JavaScript — no framework, no build step.
I built it to explore how a voice-first assistant could look and feel in the browser before wiring up a real model.
The ideas from here later went into production chatbots and a real-time voice agent (see my [profile](https://github.com/capo0202)).

**Live demo:** https://capo0202.github.io/jarvis-experiment/

## What works

| Feature | How |
|---|---|
| Push-to-talk voice input (German) | Web Speech API (`SpeechRecognition`), mouse, touch and keyboard shortcut |
| Chat UI | Message bubbles, typing indicator, auto-resizing input |
| Replies | Keyword matching against a small set of canned answers (`getResponse()` in `js/jarvis.js`) |
| Session memory indicator | Conversation kept in `sessionStorage`, size shown in the status panel |
| Visuals | CSS-only grid background, generated particles, typewriter headline |

## What it is not

- No LLM or API call — every answer comes from a local lookup table.
- Speech recognition depends on the browser (best in Chromium-based browsers; Firefox only with the API enabled).

## Run it

Open `index.html` in a browser. That's it.

```
index.html      – layout and sections
css/style.css   – dark sci-fi theme
js/jarvis.js    – chat logic, voice input, animations
```

## If I picked it up again

- Replace `getResponse()` with a streaming call to an LLM behind a small server-side proxy (keys never in the browser)
- Persist history in `localStorage`
- Text-to-speech replies

---

Built by [Luca Caponeri](https://github.com/capo0202) · 2026
