# Job Application Tracker

This repository now contains a polished Next.js foundation for a job application tracker with routed placeholder screens, responsive shared navigation, a health-check page, and a deployment-ready structure.

## Included screens

- Dashboard
- Applications
- Interviews
- Insights
- Settings
- Health check

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the app.

## Environment variables

Copy [.env.example](.env.example) to .env.local and update values as needed.

## Deployment

This app is set up for Vercel-style deployments. Connect the GitHub repository in Vercel and use the default Next.js build settings. Preview deployments will be generated for each push, and the environment variables should be configured in the Vercel dashboard.
