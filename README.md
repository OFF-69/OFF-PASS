# SecureCheck - SkillOrbit Cybersecurity Awareness Tool

A beginner-friendly, browser-based cybersecurity awareness project. SecureCheck checks the basic characteristics of a **fictional sample password** and displays an educational Weak, Moderate, or Strong category with improvement suggestions.

> Never enter a real, current, or reused password. This is an educational demonstration, not a professional password-strength guarantee.

## Screenshots

The repository includes the source interface; rendered UI previews and the four-page PDF report are included in the submission ZIP prepared alongside this repository. Capture real browser screenshots after running the local checks if runtime evidence is required.

## Features
- Local password sample analysis in the current browser tab.
- Length and character-type checks (uppercase, lowercase, digits, symbols).
- Weak / Moderate / Strong educational classification.
- Contextual recommendations, show/hide control, and clear/reset.
- Seven password-safety awareness tips.
- Responsive dark cybersecurity interface.
- No backend, network calls, analytics, storage, cookies, or password logging.

## Run
No build step or package installation is required. Extract the repository and open `index.html` in a current browser. Use a fictional sample such as `RiverStone!2026`, select **Analyze sample**, and use **Clear** to reset.

Alternatively, run `python -m http.server 8000` in the project directory and visit `http://localhost:8000`.

To run the automated analysis tests with Node.js 18+: `node --test tests/analyzer.test.js`.

## Classification rules
| Category | Rule |
| --- | --- |
| Weak | Fewer than 8 characters, or fewer than 2 character types |
| Moderate | At least 8 characters and at least 2 character types |
| Strong | At least 12 characters and at least 3 character types |

Character types are uppercase letters, lowercase letters, numbers, and symbols. The score is a visual aid. These simple rules do not guarantee security or check breach databases.

## Privacy and safety
- No `fetch`, XMLHttpRequest, WebSocket, external password API, or analytics.
- No local storage, session storage, IndexedDB, cookies, or password logs.
- Content Security Policy sets `connect-src 'none'`.
- The form handler prevents submission to a server.
- Use fictional sample strings only.

## Project structure
```
index.html
style.css
script.js
README.md
PRIVACY.md
tests/
  analyzer.test.js
```

## AI assistance disclosure
AI assistance was used to draft code and documentation. The student should review the implementation and be ready to explain the HTML structure, CSS, JavaScript conditions, input validation, and privacy controls during assessment.