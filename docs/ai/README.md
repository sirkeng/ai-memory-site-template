# AI Docs

This folder contains the AI-readable documentation for this template repository.

Use it to give an AI assistant clean context about:

- who the site is for
- what content should exist
- which public-safe details should be used
- how to turn profile notes into website copy

## Folder Map

- `WORKSPACE_INDEX.md`: AI-first entry point for any new session
- `memory/`: reusable rules, vision, and current-state templates
- `profile/`: fill-in files for identity, projects, services, and contact details
- `prompts/`: reusable prompt starters for copy generation and refinement

## Fast Start

1. Fill the files in `docs/ai/profile/`.
2. Review the template context in `docs/ai/memory/`.
3. Use the prompt files in `docs/ai/prompts/` to generate or refine site content.
4. Replace placeholder values in the frontend.

## Suggested Fill Order

1. `profile/IDENTITY_TEMPLATE.md`
2. `profile/PROJECTS_TEMPLATE.md`
3. `profile/SERVICES_TEMPLATE.md`
4. `profile/CONTACT_TEMPLATE.md`

## What To Keep Public-Safe

- Use only information you are comfortable publishing.
- Avoid private clients, internal project names, confidential metrics, or sensitive contact details.
- Prefer public-safe summaries over exact internal history.
- If a detail is not confirmed, keep the placeholder instead of guessing.

## AI Session Starter

```text
Start by opening docs/ai/WORKSPACE_INDEX.md first and use it as the front door for the session.
Then follow the workspace index to load the required memory and profile context before planning or implementation.
```
