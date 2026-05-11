# ContentForge — AI Content Generator

A professional React web app for generating AI-powered content using Groq + LLaMA 3.3.

## Features
- Generate Blog Posts, Emails, Social Captions, Summaries, and Ad Copy
- Prompt Library with 6 ready-made templates
- Prompt Engineering 101 — before/after comparisons
- "View engineered prompt" toggle to show the full prompt sent to the AI
- Fully responsive, light-mode SaaS UI

## Project Structure

```
src/
├── App.jsx                          # Root component
├── App.module.css
├── main.jsx
├── styles/
│   └── globals.css                  # CSS variables + base styles
├── data/
│   └── constants.js                 # All static data (prompt library, types, tones)
├── utils/
│   └── promptUtils.js               # buildPrompt() + generateContent() API call
└── components/
    ├── Header/
    ├── Hero/
    ├── Generator/
    │   ├── GeneratorForm.jsx
    │   └── OutputPanel.jsx
    ├── PromptLibrary/
    ├── LearnSection/
    ├── HowItWorks/
    └── Footer/
```

## Setup

1. Clone the repo
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file:
   ```
   VITE_GROQ_API_KEY=your_groq_api_key_here
   ```
4. Start the dev server:
   ```bash
   npm run dev
   ```

## Getting a Groq API Key
Visit [console.groq.com](https://console.groq.com) → sign up → API Keys → Create Key (it's free).

## Build for Production
```bash
npm run build
```

## Tech Stack
- **React 18** + Vite
- **Groq API** (LLaMA 3.3 70B Versatile)
- **CSS Modules** — zero external UI libraries
- **Google Fonts** — Sora + Lora + JetBrains Mono