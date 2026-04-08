# Memory Index

Open this file first after `docs/ai/WORKSPACE_INDEX.md`.

This file explains which template docs an AI assistant should load before planning, writing copy, or editing the site.

## Default Load

Load these files before proposing structure, copy, or implementation changes:

- `00_CONTROL_LAYER/AI_RULES.md`
- `01_VISION_LAYER/PROJECT_VISION_TEMPLATE.md`
- `02_STATE_LAYER/PROJECT_CONTEXT_TEMPLATE.md`
- `02_STATE_LAYER/CURRENT_STATE_TEMPLATE.md`

## Conditional Load

Load additional files only when needed:

- `02_STATE_LAYER/ROADMAP_TEMPLATE.md` for planning future sections or feature phases
- `../profile/IDENTITY_TEMPLATE.md` for hero, about, metadata, and positioning work
- `../profile/PROJECTS_TEMPLATE.md` for showcase or case-study content
- `../profile/SERVICES_TEMPLATE.md` for service and CTA sections
- `../profile/CONTACT_TEMPLATE.md` for contact routes and public links

## Usage Rules

- Treat the frontend code as the source of implementation truth.
- Treat the profile files as the source of owner-provided public content.
- Do not invent personal facts, project claims, or results.
- Prefer placeholders when real information is missing.
- Keep generated content public-safe and easy to customize.

## Writeback Guidance

When the cloned project changes:

- update profile files when personal content changes
- update project context when scope changes
- update current state when implementation status changes
- update roadmap when future plans change
