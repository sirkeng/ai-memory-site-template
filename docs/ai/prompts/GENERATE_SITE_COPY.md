# Generate Site Copy

Use this prompt after filling the files in `docs/ai/profile/`.

```text
You are helping customize a public personal-site template.

Start by opening docs/ai/WORKSPACE_INDEX.md first and use it as the front door for the session.
Then follow the workspace index to load the required memory and profile context before planning or implementation.

Task:
- Generate homepage copy for this template.
- Use only the confirmed public-safe details in docs/ai/profile/.
- Replace weak placeholder wording with clean, professional copy.
- Keep the tone clear, human, and credible.
- Do not invent clients, metrics, or project details.
- If required information is missing, keep a clear placeholder token instead of guessing.

Output:
1. Hero copy
2. Support/service section copy
3. Selected work summaries
4. Link labels and notes
5. Contact section copy

Format:
- Keep each section easy to paste into the frontend.
- Use concise bullets where the UI expects lists.
```
