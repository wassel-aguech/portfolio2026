# Wassel Aguech — Portfolio (Angular 17, Modern Dark)

Full-stack developer portfolio: Home, About, Skills, Experience, Projects (filterable), Testimonials, Blog, Contact.

## Run in VS Code

1. Open this folder in VS Code
2. Install Node.js 18+ then:
```bash
npm install
npm start
```
3. Open http://localhost:4200

## Build
```bash
npm run build
```

## Customize
- Edit `src/app/data/portfolio-data.ts` for name, projects, skills, experience, blog
- Edit `src/app/components/contact.component.ts` for your real email
- Colors in `src/styles.css` (:root variables)

## Deploy free
- Vercel / Netlify: `npm run build`, publish `dist/wassel-aguech-portfolio/browser`
- GitHub Pages: `ng add angular-cli-ghpages` then `ng deploy`
