# Anil Upreti — Portfolio

A premium, responsive, black-themed developer portfolio built with React, Vite, Tailwind CSS, and Lucide icons.

## Live website (share this link)

**https://aniluprt.github.io/Anil-Portfolio/**

Deployed from https://github.com/aniluprt/Anil-Portfolio using GitHub Pages Actions.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Content sources

- All biographical content, education, training, and project descriptions come from `Anil Upreti Resume.pdf`.
- The original PDF is copied verbatim to `public/assets/Anil_Upreti_Resume.pdf` and is served as `Anil_Upreti_Resume.pdf`.
- Repository cards are fetched live from `https://api.github.com/users/aniluprt/repos?per_page=100&sort=updated`, sorted by most recently updated, with forked and empty repositories excluded.
- Curated descriptions and technology tags in `src/data/content.js` were verified against repository descriptions, README files, and dependency manifests.
- If the GitHub API is unavailable, only the two resume projects with verified repository URLs are shown; no placeholder links are invented.

## External links

- GitHub: https://github.com/aniluprt
- LinkedIn: https://www.linkedin.com/in/anil-upreti-6883663b3/
- Email: uprtanil@gmail.com

The contact section has no form. It uses direct `mailto:` and `tel:` links so visitors can reach Anil through their own email app or phone.

## Push to GitHub / publish live

The repository already contains a GitHub Actions workflow at `.github/workflows/deploy.yml`.

```bash
cd "D:\Anil Portfolio"
git add .
git commit -m "Add portfolio site with GitHub Pages deployment"
git push -u origin main
```

Then, once in GitHub:

1. Open https://github.com/aniluprt/Anil-Portfolio/settings/pages
2. Under **Build and deployment → Source**, choose **GitHub Actions**
3. Open the **Actions** tab and wait for the workflow to finish
4. Visit **https://aniluprt.github.io/Anil-Portfolio/**

Every future `git push` to `main` updates the live site automatically.
