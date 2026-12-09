# Phish Awareness Lab documentation

Linkwise is an offline, client-side awareness lesson. It teaches learners to examine a URL’s actual hostname, treat requests for one-time codes as suspicious, and verify unexpected messages through a known route. It is a learning exercise, not a URL reputation service.

## Run the lesson

Open [index.html](../index.html) in a modern browser. There is no build process, dependency installation, or network requirement.

## Lesson flow

1. Read a fictional message and inspect the associated URL.
2. Choose the safest next action from the scenario options.
3. Review the explanation and score for the current page session.

The scenarios cover a shared-document lure on an unrelated hostname, an MFA reset request that asks for a code, and an unexpected payroll notice that should be checked by opening the known HR portal independently. The hostname display uses the browser’s built-in URL parser. It does not check DNS, certificates, redirects, domain age, or reputation.

## Privacy and safety

All examples use fictional `.test` hostnames. The score stays in the open page session and is not saved or sent. The project has no credential form, analytics, external fonts, cookies, or submission endpoint. Do not adapt it to impersonate real organizations or collect real credentials. See the [threat model](../THREAT_MODEL.md).
