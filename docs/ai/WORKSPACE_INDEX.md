# Workspace Index

AI should start here first.

This is the AI-first entry point for the repository.
Use it to understand the documentation structure before planning, rewriting copy, or changing the site.

## Structure

- `memory/`: generic project rules, vision, and current-state templates
- `profile/`: personal details to customize for the cloned site
- `prompts/`: reusable prompts for generating public-facing content

## Profile File Guide

- `profile/IDENTITY_TEMPLATE.md`: name, role, headline, bio, keywords
- `profile/PROJECTS_TEMPLATE.md`: public-safe project stories and proof of work
- `profile/SERVICES_TEMPLATE.md`: service areas, opportunity types, CTA direction
- `profile/CONTACT_TEMPLATE.md`: public contact routes and profile links

## Where To Go Next

1. Open `memory/MEMORY_INDEX.md`.
2. Load the default template context.
3. Load the relevant files in `profile/` when the task needs personal content.
4. Use a prompt file in `prompts/` when generating or refining copy.

## Working Flow

`WORKSPACE_INDEX -> MEMORY_INDEX -> relevant memory -> relevant profile -> prompt`

Keep the context selective.
Load only the files needed for the current task.
If required facts are missing, preserve placeholders instead of inventing details.
