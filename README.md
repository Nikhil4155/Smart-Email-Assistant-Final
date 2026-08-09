# 📧 AI Email Assistant

An AI-powered email reply generator with three integrated pieces: a **Spring Boot backend** that talks to the Gemini API, a **React web app** for generating replies manually, and a **Chrome extension** that injects an "AI Reply" button directly into Gmail's compose window.

> Generate professional, friendly, or casual email replies instantly — either from a standalone web UI or right inside Gmail.

---

## ✨ Features

- **One-click Gmail integration** — an "AI Reply" button is injected into the Gmail toolbar via a Chrome extension (Manifest V3).
- **Standalone web app** — paste any email and generate a reply with a clean, minimal UI built with React + Material UI.
- **Tone control** — choose Professional, Casual, or Friendly tones for the generated reply.
- **Spring Boot REST API** — a lightweight `/api/email/generate` endpoint that wraps Google's Gemini API.
- **Copy-to-clipboard** support in the web app for quick reuse.

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 21, Spring Boot 3.5, Spring WebFlux (`WebClient`), Lombok |
| AI Model | Google Gemini API |
| Frontend | React 19, Vite, Material UI (MUI), Axios |
| Browser Extension | Chrome Extension (Manifest V3), Vanilla JS |
| Build Tools | Maven (backend), npm/Vite (frontend) |

---

## 🔄 How It Works (Workflow)

```mermaid
flowchart TD
    A[User opens Gmail / Web App] --> B{Which client?}
    B -->|Gmail| C[Chrome Extension injects<br/>'AI Reply' button into toolbar]
    B -->|Web App| D[React UI: paste email + select tone]

    C --> E[Extension scrapes email thread content]
    D --> F[User clicks 'Generate Reply']

    E --> G[POST /api/email/generate]
    F --> G

    G --> H[Spring Boot Controller<br/>EmailGeneratorController]
    H --> I[EmailGeneratorService<br/>builds prompt with tone + email content]
    I --> J[Gemini API<br/>generateContent]
    J --> K[Service parses JSON response<br/>extracts generated text]
    K --> L[Reply returned to client]

    L -->|Gmail| M[Text inserted directly<br/>into compose box]
    L -->|Web App| N[Reply shown in UI<br/>+ Copy to Clipboard]
```

**short note for the users:**
1. The user provides an email (either pasted into the web app, or auto-scraped from an open Gmail thread by the extension).
2. The client sends a `POST` request to the Spring Boot backend with the email content and selected tone.
3. The backend builds a prompt and calls the **Gemini API**.
4. The response is parsed and the generated reply text is sent back.
5. The reply is either inserted straight into the Gmail compose box, or displayed in the web app.

---

## 📁 Project Structure

```
email-assistant/
├── Email-Writer-sb/                     # Spring Boot backend
│   ├── src/main/java/com/example/Email_Writer_sb/
│   │   ├── EmailWriterSbApplication.java     # Main entry point
│   │   ├── controller/
│   │   │   └── EmailGeneratorController.java # REST endpoint (/api/email/generate)
│   │   ├── service/
│   │   │   └── EmailGeneratorService.java     # Builds prompt, calls Gemini API, parses response
│   │   └── dto/
│   │       └── EmailRequest.java              # Request payload (emailContent, tone)
│   ├── src/main/resources/
│   │   └── application.properties             # Gemini API URL & key (via env vars)
│   └── pom.xml
│
├── email-assistant-react-frontend/       # Standalone React web app
│   ├── src/
│   │   ├── App.jsx                       # Main UI: input box, tone selector, generate button
│   │   ├── main.jsx
│   │   └── assets/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── email-assistant-ext/                  # Chrome extension (Manifest V3)
    ├── manifest.json                     # Permissions, content script config
    ├── content.js                        # Injects AI Reply button into Gmail, calls backend API
    └── content.css                       # Button styling
```

---

## 🚀 Getting Started

### Prerequisites
- Java 21+
- Maven (or use the included `mvnw` wrapper)
- Node.js 18+ and npm
- A [Google Gemini API key](https://ai.google.dev/)
- Google Chrome (for the extension)

### 1. Backend (Spring Boot)

```bash
cd Email-Writer-sb
```

Set the required environment variables (the API URL/key are **not** hardcoded — they're read from the environment):

```bash
export GEMINI_URL="https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key="
export GEMINI_KEY="your-gemini-api-key"
```

Run the app:

```bash
./mvnw spring-boot:run
```

The API will be available at `http://localhost:8080/api/email/generate`.

**Example request:**
```bash
curl -X POST http://localhost:8080/api/email/generate \
  -H "Content-Type: application/json" \
  -d '{
        "emailContent": "Hi, can we reschedule tomorrow'\''s meeting?",
        "tone": "professional"
      }'
```

### 2. Frontend (React Web App)

```bash
cd email-assistant-react-frontend
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`) in your browser. Make sure the backend is running so the app can reach `http://localhost:8080`.

### 3. Chrome Extension

1. Go to `chrome://extensions`.
2. Enable **Developer mode** (top-right toggle).
3. Click **Load unpacked** and select the `email-assistant-ext` folder.
4. Open [Gmail](https://mail.google.com), open a compose/reply window, and look for the **AI Reply** button in the toolbar.
5. Click it — the generated reply is inserted directly into the compose box.

> The extension currently points to `http://localhost:8080`, so keep the backend running while testing it.

---

## 🔌 API Reference

**`POST /api/email/generate`**

Request body:
```json
{
  "emailContent": "string (required)",
  "tone": "professional | casual | friendly (optional)"
}
```

Response: plain text containing the generated email reply.

---

## 🛣️ Roadmap / Possible Improvements

- [ ] Deploy the backend (e.g. Render/Railway) and update the extension/frontend to use a live URL instead of `localhost`
- [ ] Add authentication / rate limiting to the API
- [ ] Support additional tones and multi-language replies
- [ ] Package and publish the Chrome extension to the Web Store
- [ ] Add unit tests for the service layer and prompt-building logic

---

## 📄 License

This project is open source. Add a license of your choice (e.g. MIT) before publishing.