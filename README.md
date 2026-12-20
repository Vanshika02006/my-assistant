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

No API key is stored in this repo. To give Pip a Gemini brain, open **Pip's brain** under the chat box, paste your Gemini API key (get one at https://aistudio.google.com/apikey) and press Save. The key is kept only in that browser's localStorage and is sent only to Google's Gemini API. Without a key, Pip uses built-in offline replies. Every visitor uses their own key and their own data.
