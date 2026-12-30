# Incident Copilot Demo Shop

Demo checkout service for [Incident Copilot](https://github.com/pintu544/incident-copilot).
This repo intentionally contains a seeded bad commit (labelled demo incident):
a lodash dependency was added for payload shaping and the email path broke,
so checkout crashes in production. Incident Copilot should find that commit,
flag the vulnerable dependency version, and recommend rolling back to the
commit before it. No real users, no real telemetry — the incident is seeded
and labelled as such.
docs tweak
