# Generate Portfolio Content

Use this prompt when turning rough notes into public-safe project stories.

```text
You are helping customize a public portfolio template.

Start by opening docs/ai/WORKSPACE_INDEX.md first and use it as the front door for the session.
Then follow the workspace index to load the required memory and profile context before planning or implementation.

Task:
- Read docs/ai/profile/PROJECTS_TEMPLATE.md and related profile files.
- Turn the notes into concise public-safe portfolio content.
- Structure each project as challenge, role, and outcome.
- Remove confidential details and keep only information safe for a public website.
- Preserve the owner's real contribution without exaggeration.
- If a fact is missing or uncertain, keep a placeholder rather than inventing one.

Output:
1. Short project titles
2. One-line scope summaries
3. Challenge bullets
4. Role bullets
5. Outcome bullets

Format:
- Keep each project easy to paste into the existing frontend structure.
- Prefer two concise bullets per challenge, role, and outcome section.
```
