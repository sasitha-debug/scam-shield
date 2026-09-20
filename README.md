# 🛡️ Scam Shield

**Check any suspicious SMS, WhatsApp or email message in seconds, in Tamil or English.**

Built for **HACKDAY 1.0** (DECODEP) · Theme: *Tech for a Better Tomorrow*

🔗 **Live demo:** https://scam-shield-lime.vercel.app/
💻 **Repository:** https://github.com/sasitha-debug/scam-shield

---

## The problem

Online scams are growing fast in India: fake bank KYC messages, UPI refund tricks, lottery prizes, fake job offers, and OTP theft. Many victims, especially first-time smartphone users and people who are more comfortable in Tamil than English, cannot tell a real message from a scam. By the time they realise, the money is gone.

## The solution

**Scam Shield** lets anyone paste a suspicious message and instantly get:

- A verdict: **Looks safe / Suspicious / Likely a scam**
- A **risk score** (0-100%)
- **Clear reasons** why the message looks risky
- **Practical next steps**, including the national cyber crime helpline **1930**
- All of the above in **English or தமிழ்**

No login, no install, no data stored. Just paste and check.

## Features

- AI-based scam detection (fake urgency, suspicious links, OTP/money requests, look-alike domains)
- Tamil and English support, with instant language switch
- One-click sample messages for quick demo
- Colour-coded result (green / orange / red) with animated risk bar
- Copy result to share with family and friends
- Fully responsive (mobile first) and keyboard accessible
- API key hidden on the server, never exposed in the browser

## Tech stack

| Part | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript (no framework) |
| Backend | Vercel Serverless Function (`api/check.js`, Node.js) |
| AI | Google Gemini API |
| Hosting | Vercel |
| Development help | AI tools (Claude) were used as a coding assistant |

## How it works

```
User pastes message
      ↓
Frontend (script.js) → POST /api/check
      ↓
Serverless function (holds the secret API key) → Gemini API
      ↓
JSON result: verdict, riskScore, summary, reasons, nextSteps
      ↓
Frontend shows the result in the selected language
```

The server validates the input (empty / too long), treats the message strictly as data (so instructions hidden inside a scam message cannot control the AI), and makes sure the verdict always matches the risk score.

## Project structure

```
scam-shield/
├── index.html      # page layout
├── style.css       # design and responsive styles
├── script.js       # UI logic, Tamil/English, API call
├── api/
│   └── check.js    # backend: talks to Gemini securely
└── README.md
```

## Run it yourself

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/apikey)
2. Fork or clone this repository
3. Deploy on [Vercel](https://vercel.com) and add an environment variable:
   - `GEMINI_API_KEY` = your key
   - *(optional)* `GEMINI_MODEL` = a specific Gemini model name
4. Open the deployed link

For local testing, install the Vercel CLI and run `vercel dev` in the project folder.

## Real-world impact

- Helps people avoid losing money before they click or reply
- Explains *why* a message is risky, so users learn to spot scams themselves
- Tamil support makes it usable for people who are often left out of English-only tools
- Points victims to the right place quickly (helpline 1930, cybercrime.gov.in)

## Feasibility and scalability

- Stateless and serverless, so it scales automatically with traffic
- No database, so there is no personal data to protect or leak
- Low running cost using a lightweight AI model

## Limitations

- Results are an AI-based estimate, not a guarantee. Users should never share OTP, PIN or passwords.
- Free API tier has rate limits.

## Future scope

- More Indian languages (Hindi, Telugu, Malayalam, Kannada)
- Screenshot upload (read scam messages from images)
- Suspicious link and UPI ID reputation checks
- WhatsApp / Telegram bot for one-tap checking
- Community-reported scam database for early warnings

---

Made with ❤️ by Sasitha for HACKDAY 1.0
