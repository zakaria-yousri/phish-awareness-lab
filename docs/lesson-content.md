# Lesson flow and design

Linkwise is a static, client-side awareness exercise. It demonstrates safe decisions with fictional `.test` hostnames; it is not a live URL reputation checker.

## Scenarios

1. **Shared document:** familiar brand text appears inside a longer, unrelated hostname.
2. **MFA reset:** a message requests a one-time code and places a brand name in a query parameter.
3. **Payroll notice:** the URL looks plausible, but the request is unexpected; the safe response is to open the known HR portal independently.

Each scenario asks for the safest next step, explains the answer, and records a score only in the current page session. The score is not stored or sent.

## URL handling

The hostname reveal uses the browser's built-in `URL` parser against a hard-coded scenario URL. It shows parsing structure; it does not check DNS, certificates, redirects, domain age, or reputation. A plausible hostname alone cannot prove a message is safe.

## Privacy boundary

The page has no credential form, cookies, analytics, external fonts, network calls, or submission endpoint. All examples are fixed in `app.js`.
