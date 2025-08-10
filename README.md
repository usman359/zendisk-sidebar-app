# ZenYC Public API Mini (Zendesk Ticket Sidebar App)

A Zendesk App Framework (ZAF v2) ticket sidebar app built with React + Vite. It reads ticket requester email/subject/description, fetches customer profile and last 3 posts from JSONPlaceholder, and generates a reply draft with Copy/Refresh/Regenerate actions.

## Features

- ZAF v2: reads `ticket.requester.email`, `ticket.subject`, `ticket.description`
- Public APIs:
  - Users by email: `GET https://jsonplaceholder.typicode.com/users?email=`
  - Posts by user: `GET https://jsonplaceholder.typicode.com/posts?userId=`
- Reply draft template (no AI), tone: Friendly / Concise
- Buttons: Regenerate, Copy to Clipboard, Refresh Data
- Loading, error, and not found states, plus retry
- Tailwind and shadcn-style UI components

## Dev

```bash
npm i
npm run dev
```

Local dev has a fallback (no ZAF). You can pass sample params:

```
http://localhost:5173/?email=Sincere@april.biz&subject=Hello&description=Test
```

## Build for Zendesk

```bash
npm run build
```

This outputs to `app/assets/`. The manifest is at `app/manifest.json` mapped to `assets/index.html`.

## Install in Zendesk

- Create a private app in Zendesk Support and upload the ZIP of the project folder containing `app/manifest.json` and `app/assets/`.

## Notes

- ZAF SDK is loaded via `<script src="https://static.zdassets.com/zendesk_app_framework_sdk/2.0/zaf_sdk.min.js"></script>` in `index.html`.
- For local dev, the app mocks ZAF by reading URL params.
