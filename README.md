# HealthBot – Your Healthcare Assistant

HealthBot is a responsive healthcare information chatbot built with HTML, CSS, browser JavaScript, and a small Express backend. The backend sends conversation context to OpenAI without exposing the API key to the browser. Users sign in with Firebase Authentication; chat history remains in browser localStorage and is separated by Firebase user ID.

## Features

- Friendly home, chat, history, and about pages
- Firebase email/password registration, login, password reset, and logout
- OpenAI Responses API integration through a server-side endpoint
- AI symptom checker with structured general explanations, self-care guidance, and urgent-care direction
- Daily Health Tips and Wellness Dashboard with rotating daily advice, topic filters, AI-generated tips, and saved favorites
- Conversation context for follow-up questions
- English, Kannada, and Hindi interface and response-language selection
- Browser-local conversations with search, today/older grouping, rename, delete, clear-all, and TXT/PDF transcript downloads
- Voice input with editable speech transcripts and per-response text-to-speech playback
- Symptom descriptions can be dictated with the selected language's browser speech recognition
- Local TXT and PDF downloads for the currently open conversation, with page numbers and Kannada/Hindi PDF fonts
- Responsive layout, suggested questions, loading indicator, and API error messages
- Healthcare safety instructions covering emergency escalation, diagnosis, and medication boundaries

## Requirements

- Node.js 20 or newer
- An OpenAI API key with API access and available usage

## Run locally

1. In this folder, install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and add your API key:

   ```env
   OPENAI_API_KEY=your_real_api_key
   OPENAI_MODEL=gpt-4.1-mini
   PORT=3000
   ```

   Keep `.env` private. It is excluded from Git; never put the API key in frontend files.

3. Start the server:

   ```sh
   npm start
   ```

   For development with automatic server restarts, use `npm run dev`.

4. Open [http://https://healthbot-6hbm.onrender.com](http://https://healthbot-6hbm.onrender.com).

## Firebase Authentication setup

Firebase Authentication is required to use the dashboard. The Firebase web configuration is public client configuration; it is not a password or server secret. Never put service-account credentials or private keys in the `public` folder.

1. In the [Firebase Console](https://console.firebase.google.com/), create a project and register a Web app.
2. Open **Authentication → Sign-in method** and enable **Email/Password**.
3. In **Authentication → Settings → Authorized domains**, ensure `localhost` is listed for local testing.
4. Copy the Web app's `apiKey`, `authDomain`, `projectId`, and `appId` into `public/firebase-config.js`, replacing the `YOUR_...` placeholders.
5. Start HealthBot using the instructions above and register a test account. The app creates the Firebase Auth account and stores the profile's display name in Firebase Authentication.

The login screen provides password reset by email. Firebase does not disclose whether an email address has an account when password reset succeeds; test the reset link using an email inbox you control. Passwords are sent directly to Firebase Authentication and are never saved in localStorage.

### Chat history and account separation

Conversation history is stored only in this browser under a key scoped to the signed-in Firebase UID (`healthbot.conversations.v1.<uid>`). Favorite wellness tips are also stored in browser localStorage under a separate UID-scoped key (`healthbot.wellness-favorites.v1.<uid>`); generated tips are not saved unless you choose to favorite them. On sign-out, in-memory conversations and favorites are cleared; signing in as another user loads that user's separate data. Existing anonymous history under the old `healthbot.conversations.v1` key is deliberately left untouched and is not imported into an account. Local data does not sync to another browser or device and is not encrypted; do not use this browser-local storage approach on a shared or untrusted device for sensitive information.

HealthBot does not currently use Firestore, so no Firestore rules are active or needed. If you later move conversation storage to Firestore, use owner-scoped paths and require the authenticated UID to match the path UID. For example, in **Firestore Database → Rules**:

```text
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/conversations/{conversationId} {
      allow read, write: if request.auth != null
                         && request.auth.uid == userId;
    }
  }
}
```

Publish rules before deploying any Firestore-backed history. These example rules do not apply to the current localStorage implementation.

### Test registration and login

1. Open the site and choose **Register**.
2. Create an account with a name, valid email, and password of at least 6 characters. Confirm the password.
3. Start a conversation, sign out, then sign in again; the conversation should still appear.
4. Sign in as a different test account in the same browser; the first account's conversations should not appear.
5. Test **Forgot password?** using an email inbox you control, then test logout.

## Project structure

```text
healthbot/
├── public/
│   ├── app.js              # Chat UI, symptom checker, authentication, user-scoped history
│   ├── firebase-config.js  # Firebase web-app configuration (public client config)
│   ├── index.html          # Login, registration, and dashboard views
│   ├── styles.css          # Responsive visual design
│   └── fonts/              # Licensed Noto fonts for Kannada/Hindi PDF exports
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js        # Express API and OpenAI integration
```

## API

- `GET /api/health` — server availability check
- `POST /api/chat` — accepts `{ "language": "en" | "kn" | "hi", "messages": [{ "role": "user" | "assistant", "content": "..." }] }` and returns `{ "answer": "..." }`
- `POST /api/symptom-check` — accepts `{ "description": "...", "symptoms": ["headache"], "duration": "one_to_three_days", "language": "en" }` and returns `{ "assessment": { "possibleExplanations": [], "wellnessGuidance": [], "professionalCare": [], "urgentCareGuidance": "..." } }`. Symptom IDs are `headache`, `fever`, `cough`, `sore_throat`, `stomach_discomfort`, `fatigue`, and `dizziness`; duration IDs are `less_than_day`, `one_to_three_days`, `four_to_seven_days`, `more_than_week`, and `unsure`.
- `POST /api/health-tip` — accepts `{ "category": "general" | "nutrition" | "sleep" | "fitness" | "hygiene", "language": "en" | "kn" | "hi" }` and returns a general educational tip as `{ "tip": { "title": "...", "explanation": "..." } }`.

The server validates the selected response language and conversation input, limits chat requests to the latest 20 messages, and provides a clear configuration error when `OPENAI_API_KEY` is missing. Symptom-check requests are sent directly from the existing Express backend to the OpenAI Responses API with response storage disabled. HealthBot does not store symptom submissions; a result is added to browser-local chat history only when the user chooses **Save result to chat history**.

## Voice interaction

Choose English, Kannada, or Hindi in the chat header to translate the chat controls and set the chatbot's response language. The preference is saved in this browser and is also used for speech recognition; the model still receives the original message text and conversation context.

Use the microphone button in the chat composer to dictate a question, then review or edit the recognized text before sending it. Use the speaker control on an assistant reply to read it aloud; the voice output toggle mutes playback, and selecting the active speaker button stops it.

Voice input requires a browser that supports the Web Speech recognition API (for example, current Chrome or Edge), microphone permission, and a secure context such as `localhost` or HTTPS. Speech recognition is not available in every browser. Speech playback uses the browser's built-in voices; Kannada and Hindi playback depends on suitable voices being installed. Typing and chat history remain available when voice features are unsupported.

The **Symptom Checker** also accepts voice dictation. The recognized transcript appears in its editable description field before analysis. Its results are general educational information, not a diagnosis; urgent or worsening symptoms require qualified medical attention, and life-threatening symptoms require local emergency services.

## Daily Health Tips and Wellness Dashboard

The homepage shows a curated tip that rotates by local calendar day, clickable wellness topic cards, and category-filtered tips in English, Kannada, or Hindi. Use **Generate Health Tip** to request a short, general educational tip from the existing server-side OpenAI integration. The API key remains on the backend. Favorite tips are saved only in the current browser and are separated by Firebase UID; generated tips are not stored unless you favorite them. The dashboard content is general wellness education and is not a substitute for professional care.

## Downloading conversations

Use the download icon in the top bar and choose TXT or PDF to export only the currently open conversation. Files are generated in the browser; conversation contents are not sent to the server for export. The TXT file includes the conversation title, saved date/time, language, speaker labels, and every message. The PDF includes the HealthBot mark, conversation details, readable transcript layout, and page numbers. Bundled Noto Sans Kannada and Noto Sans Devanagari fonts are used for Kannada and Hindi PDFs; English uses the built-in PDF font. These font files and their Open Font License notices are in `public/fonts/`.

## Healthcare safety

HealthBot provides general education only. It does not diagnose, prescribe, or replace a qualified healthcare professional. It tells users not to change prescribed medication without professional advice and to contact local emergency services for potentially life-threatening symptoms. AI responses can be inaccurate; seek professional care for personal medical concerns.
