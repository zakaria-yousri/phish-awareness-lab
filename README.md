# Phish Awareness Lab 📨

**A browser-based, offline lesson that helps learners inspect links and make safer decisions about unexpected messages.**

![Linkwise lesson overview](overview.svg)

[Overview](#overview) · [Lesson flow](#lesson-flow) · [Project structure](#project-structure) · [Open the lesson](#open-the-lesson) · [Scenarios](#scenarios) · [Privacy and limits](#privacy-and-limits)

---

## Overview

Linkwise presents three short phishing-awareness scenarios. Learners inspect a displayed URL, choose a safe response, then see an explanation. The lesson focuses on checking the real hostname, treating one-time-code requests as suspicious, and verifying unexpected messages through a trusted route.

This is an educational exercise, not a URL reputation checker. It does not decide whether a real link is safe.

### What this project demonstrates

- Responsive, accessible HTML and CSS with a small client-side JavaScript flow.
- Parsing a URL into hostname and other components with the browser URL API.
- Teaching safe decision-making without impersonating a real service.
- Keeping scores in the current page session without sending or saving them.
- Building an interactive learning demo with no dependencies or backend.

## Lesson flow

```mermaid
flowchart LR
  A[Read fictional message] --> B[Inspect displayed URL]
  B --> C[Choose a response]
  C --> D[See explanation]
  D --> E[Next scenario and session score]
```

![Illustrative lesson flow](docs/lesson-flow.svg)

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Lesson page and scenario interface |
| `style.css` | Responsive visual styling and interaction states |
| `app.js` | Scenario content, URL parsing, feedback, and session score |
| `overview.svg` | Project overview graphic |
| `docs/` | Lesson design, flow preview, and privacy notes |
| `THREAT_MODEL.md` | Scope, assumptions, and safe-use notes |

## Open the lesson

No installation is required. Open [`index.html`](index.html) in a modern browser. It works offline and makes no network requests.

## Scenarios

| Scenario | Skill practiced |
| --- | --- |
| Shared document | Find the actual hostname when familiar brand wording appears elsewhere in the URL |
| MFA reset | Treat an unexpected one-time-code request as a warning sign |
| Payroll notice | Verify an unexpected message using a known portal opened independently |

Every URL uses a fictional `.test` hostname. A plausible hostname by itself cannot prove a message is safe.

## Documentation

- [Documentation index](docs/README.md)
- [Lesson content and design](docs/lesson-content.md)
- [Threat model](THREAT_MODEL.md)

## Privacy and limits

The lesson has no credential form, analytics, tracking, external fonts, cookies, or submission endpoint. The score exists only in the current page session. The URL parser shows URL structure; it does not check DNS, certificates, redirects, domain age, or reputation. Do not adapt the lesson to impersonate real organizations or collect credentials.

## License

[MIT](LICENSE)
