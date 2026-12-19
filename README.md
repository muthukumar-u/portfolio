# Muthukumar Portfolio

Personal portfolio built with React, TypeScript, Vite and Tailwind CSS.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Three Fiber
- EmailJS

## Getting Started

```bash
npm install
cp .env.example .env
npm run dev
```

## Build

```bash
npm run build
```

## Environment Variables

Create a `.env` file from `.env.example` and configure:

```env
VITE_RESUME_URL=https://drive.google.com/file/d/1BlmLlO8keWjeBQqh8nU1Ze5apaume5DE/view
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## Updating the Resume

All resume buttons use `VITE_RESUME_URL` from `.env` through `personal.resumeUrl`
and open the Google Drive PDF viewer, where visitors can download the current version.
Local resume copies are not included in `public/`.

Keep the Drive file shared as **Anyone with the link → Viewer**, with downloads
enabled. To update the resume without redeploying the portfolio, select the
existing PDF in Drive and choose **File information → Manage versions → Upload
new version**. Replace the version of the existing file to preserve its link.

If you create a different Drive file instead, update `VITE_RESUME_URL` in `.env`
and restart the development server. For production, set the same variable under
**GitHub repository Settings → Secrets and variables → Actions → Variables**,
then rebuild and redeploy. Vite embeds this public URL at build time, so changing
the environment variable requires a new deployment.

## Deployment

This project is deployed automatically using **GitHub Actions** and **GitHub Pages**.

Every push to the `main` branch triggers:

- Install dependencies
- Build the project
- Deploy to GitHub Pages

## License

This project is for personal portfolio use.
