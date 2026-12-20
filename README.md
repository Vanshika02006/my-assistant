# My assistant

A personal productivity dashboard with Pip, a 3D robot assistant built with Three.js.

- Add tasks with an importance level (very important, important, slightly important, not important), a deadline, a goal and an optional repeat.
- Talk to Pip like a friend ("went to the gym today", "I'm so tired"). Pip reacts, suggests updates you confirm, and can turn habits into regular tasks.
- Skip a low-priority task and Pip says it's okay to rest; skip an important one and Pip encourages you to do it today or tomorrow.
- Daily progress check-in, reminders for deadlines, growth analysis (this week vs last week) and a 3D bar chart of your progress.
- Pip walks and flies around the page, does each change itself, and walks to wherever you click.

## Run locally

It's a single HTML file. Serve the folder and open it in a browser:

```sh
python3 -m http.server 8765
```

Then visit http://127.0.0.1:8765/. Data is saved in your browser's localStorage.

## Live site

https://vanshika02006.github.io/my-assistant/

## Gemini AI

No API key is stored in this repo. Pip can get a Gemini key two ways:

**1. Server key on Vercel (recommended for your own deployment).** The `api/gemini.js` function reads the key from an environment variable, so it never reaches the browser. In Vercel → Project → Settings → Environment Variables add:

| Name | Required | Value |
|---|---|---|
| `GEMINI_API_KEY` | yes | your key from https://aistudio.google.com/apikey |
| `GEMINI_MODEL` | no | model name, default `gemini-flash-latest` |
| `PIP_ACCESS_CODE` | no | a code visitors must enter in **Pip's brain** before the server key works, so strangers can't use your quota |

Or with the CLI: `vercel env add GEMINI_API_KEY production`. Then redeploy. For local testing with `vercel dev`, copy `.env.example` to `.env.local`.

**2. Your own key in the browser.** Open **Pip's brain** under the chat box and paste a key. It's kept only in that browser's localStorage and sent only to Google. This also works on static hosts like GitHub Pages, and overrides the server key.

Without either, Pip uses built-in offline replies.
