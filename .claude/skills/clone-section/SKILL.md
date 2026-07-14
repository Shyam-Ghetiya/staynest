---
name: clone-section
description: End-to-end loop to clone one section of the reference — read the spec, build it, then verify it against the live reference. Use when asked to "build the <X> section".
---

# Clone a section (build → verify loop)

A repeatable loop for reproducing one section of the reference with high fidelity.

## Steps
1. **Scope** — name the section and its subcomponents (e.g. hero gallery, calendar).
2. **Read the spec** — pull the tokens this section needs from `client/src/index.css`
   `@theme`. For anything not tokenised, read the value off the live reference
   (https://airbnb-clone-umber-two.vercel.app), add it as a token, then use it.
3. **Build** — delegate to `section-builder`: React + TS + Tailwind, tokens, semantic
   markup, keyboard-accessible controls, content from the data model.
4. **Verify** — delegate to `pixel-auditor` to diff local vs reference at desktop
   width; then `a11y-auditor` if the section has interactions or modals.
5. **Fix & re-verify** — apply the ranked findings and loop until it matches.
6. **Log** — append the prompt(s) you used to `PROMPTS.md`.

## Guardrails
- Original code only — never copy the reference's class names or raw CSS.
- One section at a time; don't mark it done until it's verified against the reference.
