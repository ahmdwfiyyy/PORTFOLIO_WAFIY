# Wafiy — Portfolio (Next.js + TypeScript)

## Run it locally

You need Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit your content

All the text lives in `data/portfolio.ts`. Lines marked `TODO` still need your details:
email, LinkedIn, UiTM programme and years, internship dates.

**Add your photo:** put it in `public/` (for example `public/me.jpg`), then set
`photo: "/me.jpg"` in `data/portfolio.ts`.

**Add a project:** copy one object in the `projects` array and change the text.

## Project structure

```
app/
  layout.tsx      fonts, metadata, theme script
  page.tsx        page sections
  globals.css     all styles (light + dark theme)
components/
  Navbar.tsx      sticky glass nav + theme toggle (client)
  Hero.tsx        name, intro, photo card
  ProjectCard.tsx project card with "Technical details"
  Previews.tsx    shipping-rate and agent previews
  CopyEmail.tsx   copy-to-clipboard button (client)
  SectionHead.tsx section titles
  Icons.tsx       SVG icon sprite
data/
  portfolio.ts    your content, typed
```

## Deploy to Vercel (free)

1. Push this folder to a new GitHub repo.
2. Go to vercel.com, choose **Add New → Project**, and import the repo.
3. Keep the default settings and click **Deploy**.
