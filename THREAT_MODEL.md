# Threat model

## Goal

Teach a safe decision routine for unexpected links: pause, inspect the hostname, verify through a known route, and report suspicious messages.

## Protected assets and boundaries

- The page contains only fictional scenarios and static client-side lesson logic.
- No credential fields, analytics, cookies, network requests, or form submissions are part of the lesson.
- The displayed hostname is parsed from a hard-coded example URL with the browser URL API. It is not a reputation or safety verdict.

## In scope

- Brand-like text in subdomains or query parameters.
- Urgency and unsolicited requests for one-time codes.
- The limitation that a plausible hostname alone cannot establish trust.

## Out of scope and limitations

- Inspecting real emails, attachments, redirects, QR codes, certificates, or live websites.
- Detecting homographs, newly registered domains, malicious infrastructure, or compromised legitimate accounts.
- The `.test` hostnames are fictional examples and must not be treated as threat-intelligence data.

## Safe operation

Open `index.html` locally. The lesson works offline. Never replace the examples with a credential-harvesting or real-user phishing workflow.
