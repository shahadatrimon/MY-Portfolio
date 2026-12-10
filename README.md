# Personal Developer Portfolio

A dark, modern portfolio starter built with Next.js App Router, TypeScript, Tailwind CSS v4, Motion, and Lucide React.

## Features

- Separate Engineering and Creative project divisions
- Responsive navigation and layouts
- Project category filters
- Individual case-study routes
- Motion-based reveal and hero animations
- About and contact pages
- Accessible labels, keyboard-friendly controls, and reduced-motion support
- Centralized personal details and project content
- No fabricated client reviews, experience claims, or project metrics

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize before publishing

### 1. Personal details

Edit `data/site.ts`:

- `name` and `initials`
- `role`, `description`, and `location`
- `profileImage` (leave as an empty string to show the initials placeholder)
- `email`
- GitHub, LinkedIn, Behance, and Dribbble links
- Resume path, if you have a PDF

### 2. Add your own profile photo

The project does not include anyone's portrait. A reusable profile-photo slot appears on the Home and About pages. To add your own image:

1. Copy your image into the `public/` folder.
2. Rename it `profile-photo.png` (or use `.jpg` and update the path accordingly).
3. In `data/site.ts`, change `profileImage: ""` to `profileImage: "/profile-photo.png"`.
4. Save the file. The Home and About pages will use the same image automatically.

The image is displayed with `object-fit: contain` so the full photo is kept visible rather than being intentionally cropped. If `profileImage` is empty, the designed initials placeholder is shown. This is a source-file setup, not an online admin upload feature.

### 3. Project content

Edit `data/projects.ts`.

The included cards are clearly marked starter slots, not claims about completed work. Replace their titles, summaries, role, year, tools, overview, challenge, approach, outcome, highlights, and links with your actual projects. Add real screenshots to `public/` and extend `ProjectVisual` or the project data model to display them.

### 4. Domain and metadata

Edit `metadataBase` in `app/layout.tsx` to your real domain. Update the Open Graph metadata and add a real social preview image before launch.

### 5. Resume

Place your PDF in `public/` (for example `public/resume.pdf`) and set `resumeUrl: "/resume.pdf"` in `data/site.ts`. Add a resume link to the navigation or About page when ready.

## Build for production

```bash
npm run build
npm run start
```

## Deploy

Push the project to GitHub, import the repository into Vercel, and deploy. Add your custom domain in Vercel after deployment.

## Important contact-form note

The contact form prepares an email using the visitor's default email application. It does not send or store messages on a server. Set your real email in `data/site.ts`. If you later want a server-backed form, connect a trusted form service or add a server-side email provider with spam protection.
