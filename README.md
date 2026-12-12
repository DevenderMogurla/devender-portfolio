# Devender — Python Full Stack Developer Portfolio

A high-end, responsive, animated portfolio built with React, Vite, Framer Motion, CSS and JavaScript.

## 1. Run locally in VS Code

Install Node.js LTS first: https://nodejs.org/

1. Extract the ZIP.
2. Open the extracted `devender-python-fullstack-portfolio` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local address Vite prints, usually `http://localhost:5173`.

To test the production build:

```bash
npm run build
npm run preview
```

## 2. Personalize the portfolio before publishing

Open `src/main.jsx` and review these items:

- E-commerce repository: replace `ADD-ECOMMERCE-REPO` in the first project URL with your actual GitHub repository name.
- LinkedIn: replace `https://www.linkedin.com/` with your personal LinkedIn profile URL.
- Internship: update the Codegnan responsibilities so they accurately describe what you completed. Add dates only if you know them.
- Projects: update summaries and technology lists to match what you personally built.
- Education: verify institution spellings and percentages against your certificates.

Your supplied contact email and phone number are already included.

## 3. Push the project to GitHub

Create a new empty repository on https://github.com/new, for example `devender-portfolio`. Do not initialize it with a README if you plan to push this existing folder.

In the VS Code terminal, from the project root, run:

```bash
git init
git add .
git commit -m "Create Devender portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/devender-portfolio.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git asks you to sign in, complete the browser authentication. If Git is not installed, install it from https://git-scm.com/downloads and restart VS Code.

For later updates:

```bash
git add .
git commit -m "Update portfolio"
git push
```

## 4. Deploy and get a public portfolio link with Vercel

1. Visit https://vercel.com and sign in with GitHub.
2. Click **Add New → Project**.
3. Import your `devender-portfolio` repository.
4. Confirm these settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
5. Click **Deploy**.
6. When deployment finishes, Vercel gives you a public URL, such as `https://devender-portfolio.vercel.app` (the exact URL may differ or may be unavailable).

Every push to the connected GitHub branch can trigger a fresh deployment.

## 5. Add the portfolio to your resume

Add a clickable line in the resume header/contact section:

**Portfolio:** https://YOUR-VERCEL-URL

In Microsoft Word, select the word `Portfolio`, press `Ctrl + K`, paste your Vercel URL and save/export the resume as PDF. Test the link by opening the PDF and clicking it.

## Notes

- The project does not include a downloadable resume because no final resume file was supplied for this build.
- The E-commerce URL is intentionally a placeholder: add the correct repository URL before sharing your portfolio.
- Only list technologies and internship tasks that you can confidently explain in an interview.
