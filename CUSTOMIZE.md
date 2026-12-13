# Personalizing Your Placement Portfolio

## 1. Edit Your Details in One File
Open `src/data/portfolio.ts` and update:
- `profile`: Your name, initials, headline, university, CGPA, email, and social links (GitHub, LinkedIn, LeetCode, HuggingFace).
- `projects`: Your real AI/ML and Software Engineering projects, problem statements, architecture steps, metrics, and repo/demo URLs.
- `experiences`: Your internships, research labs, or open-source roles.
- `skillDomains` & `achievements`: Your tech stack and competitive programming / hackathon highlights.

## 2. Add Your Resume PDF
Place your resume PDF at:
`public/resume.pdf`
All **Resume** buttons across the header, hero, command palette (`Ctrl+K`), and Recruiter Brief modal link to `/resume.pdf`.

## 3. Update Browser Tab Title
Edit `<title>` in `index.html` to your own name.

## 4. Build & Deploy (Free Showcase Link)
- **Local preview**: `npm run dev`
- **Production build**: `npm run build` (outputs static files to `dist/`)
- **Vercel / Netlify**: Connect the folder/repo, build command `npm run build`, output directory `dist`. You will get a shareable `https://yourname.vercel.app` link for your resume and LinkedIn showcase.
