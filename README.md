# Phish Awareness Lab

![Linkwise phishing awareness lesson preview](overview.svg)

**Documentation:** [Lesson flow and privacy notes](docs/README.md) · [Threat model](THREAT_MODEL.md)

**A small, credential-free phishing-awareness lesson.** Three interactive scenarios teach students to inspect hostnames, treat one-time-code requests as suspicious, and verify messages through a trusted route.

## What it shows

- A responsive three-scenario quiz with score and per-answer explanations.
- A clear distinction between a full URL, its hostname, and query parameters.
- A reminder that a plausible URL alone cannot prove a message is safe.
- No sign-in form, tracking code, data submission, or credential capture.

## Run

Open `index.html` in a browser. The page needs no build step, dependencies, external fonts, or network connection.

All displayed links use fictional `.test` hostnames. Read the [threat model](THREAT_MODEL.md) before adapting the lesson. See [LICENSE](LICENSE).

