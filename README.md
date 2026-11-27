# FillAuto — bilingual voice-first form-filling prototype

FillAuto is a working hackathon prototype that demonstrates a person completing a sample scholarship application by speaking in Hindi or English. It asks one question at a time, converts speech to text in the browser, reads questions and the answer summary aloud, validates basic fields, and generates a demo application record after explicit confirmation.

## What is included

- Hindi / English language toggle
- Built-in browser microphone input using the Web Speech API
- Hindi and Indian English speech recognition locales (`hi-IN`, `en-IN`)
- Browser text-to-speech for questions and review summary
- One-question-at-a-time scholarship form
- Basic required-field and mobile-number validation
- Review, read-back and explicit confirmation
- FastAPI backend and demo JSON storage
- Print / Save as PDF through browser print
- Dockerfile, Docker Compose and API tests

## Important browser requirement

Voice input uses the browser's Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`). It is best tested in a current version of Google Chrome or Microsoft Edge. Browser support and Hindi recognition quality can vary. The app includes a typing fallback. Microphone access generally requires `localhost` or an HTTPS deployment and user permission.

The browser may use an online speech recognition service. This prototype does not provide offline speech recognition and does not guarantee that audio is processed locally.

## Run locally with Python

Requires Python 3.11+.

```bash
python -m venv .venv
# Windows PowerShell
.venv\\Scripts\\Activate.ps1
# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```

Open http://localhost:8000

## Run with Docker

```bash
docker compose up --build
```

Open http://localhost:8000

Stop with:

```bash
docker compose down
```

The demo records are stored in a Docker named volume. Do not use real personal or sensitive data.

## API

- `GET /api/health` — health check
- `POST /api/applications` — save a confirmed demo application

## Run tests

```bash
pytest -q
```

## Wispr Flow and hackathon positioning

This version intentionally focuses on the core idea and uses its own in-browser Hindi/English voice input. Wispr Flow is not integrated in this prototype build. If the hackathon judging rules require a Wispr Flow integration, add and demonstrate that as a separate later step; do not claim that this version integrates Wispr Flow.

## Demo script (up to 3 minutes)

1. Open FillAuto and explain the form-filling barrier.
2. Select Hindi and tap the microphone.
3. Speak a fictional name and show the recognized text.
4. Complete the remaining sample questions using voice.
5. Switch to English and show that the interface changes language.
6. Open the review page and play the read-back.
7. Confirm and generate the demo application.
8. Explain that this is a prototype and does not submit to a government portal.

## Current limitations

- One sample scholarship form only
- Browser speech recognition compatibility and accuracy vary
- No official government portal integration
- No document upload, Aadhaar, bank details or eligibility engine
- No authentication or production-grade personal-data storage
- Demo JSON storage is not suitable for production use

## Before publishing

- Keep the GitHub repository public if required by the hackathon.
- Never commit real application data, `.env` files or secrets.
- Test the microphone on the same browser/device used for the demo.
- Test the Docker startup on a clean machine.
- Do not describe the prototype as an official government service.
