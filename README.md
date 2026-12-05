# MDacademy36 Portfolio — Hero Portrait Layout

This version positions a real portrait on the right side of the homepage hero, inspired by the provided reference. Text, role, CTA buttons, and social links remain on the left. The rest of the page includes About, Projects, Education, Professional Skills, Contact, and Footer.

## Add your photo
1. Put your own photo in the `public` folder.
2. Name it exactly `profile.jpg` (or update the image path in `app/page.js`).
3. The photo uses `object-fit: cover` and `object-position: center top`. Adjust `.hero-portrait` in `app/globals.css` if you need to move the crop.

## Edit content
- `app/page.js`: text, projects, education, skills, links, and email.
- `app/globals.css`: theme, layout, photo position, and responsive styles.

## Run
```bash
npm install
npm run dev
```
Then open http://localhost:3000.

## Deploy
Upload the folder contents to GitHub and import the repository at https://vercel.com.

Important: the `public/profile.jpg` file is a placeholder note only; add your own photo there before running or deploying.
