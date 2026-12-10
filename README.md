# Ganesh Srikar Bulusu ? Portfolio

A React and Vite portfolio configured for GitHub Pages. Node.js 20.19+ or 22.12+ is required.

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create the static site in `dist`, or `npm run preview` to preview that build.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to its `main` branch, including `package-lock.json` and `.github/workflows/deploy.yml`.
2. In the repository, open **Settings ? Pages** and set **Build and deployment ? Source** to **GitHub Actions**.
3. The workflow builds and deploys the site on every push to `main`. Run it manually from the Actions tab if necessary. If your default branch has a different name, update the workflow branch.

The relative asset paths support both a repository site and a user site. The contact links open email, LinkedIn, and GitHub; no backend is required. Replace `public/Ganesh_Srikar_Bulusu_Resume.pdf` to update the downloadable r?sum?.
