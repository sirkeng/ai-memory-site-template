# Personal Site AI Template

This repository is a public starter for building a personal website or portfolio with:

- a simple React + TypeScript frontend
- AI-readable project documentation under `docs/ai`
- lightweight profile templates you can fill with your own public-safe details
- prompt files that help AI generate site copy and portfolio content

The goal is to make customization straightforward:

1. Clone the repo.
2. Fill the template files in `docs/ai/profile`.
3. Use the prompt files in `docs/ai/prompts` with your AI tool of choice.
4. Replace the placeholder content in the site.
5. Publish your own personal website.

## Quick Start

```bash
npm install
npm run dev
```

## Project Scope

This template is intentionally simple and static-first. It is designed to be easy to customize, easy to publish, and easy for both humans and AI tools to understand.

## Customize In Order

1. Fill the files in `docs/ai/profile/`.
2. Start AI-assisted sessions from `docs/ai/WORKSPACE_INDEX.md`.
3. Use the prompt files in `docs/ai/prompts/` if you want help generating site copy.
4. Replace the placeholder tokens in the frontend and `index.html`.
5. Replace the placeholder visual and public links.
6. Run `npm run build` before publishing.

## AI Docs Entry Point

`README.md` is the human-first overview.

`docs/ai/WORKSPACE_INDEX.md` is the AI-first entry point for AI-assisted sessions.

Suggested session starter:

```text
Start by opening docs/ai/WORKSPACE_INDEX.md first and use it as the front door for the session.
Then follow the workspace index to load the required memory and profile context before planning or implementation.
```

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Template Notes

- Replace every placeholder token such as `[YOUR_NAME]` or `[YOUR_BIO]` before publishing.
- Keep only public-safe project stories, metrics, and links.
- Swap the hero placeholder visual with your own photo, illustration, or brand asset if you want.
- `package.json` intentionally keeps `"private": true` so the template is not accidentally published to npm.
