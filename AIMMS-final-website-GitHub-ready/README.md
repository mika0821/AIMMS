# AIMMS — GitHub Pages website

Five-page black-and-yellow static website for the Armenian-International Mining and Metallurgy Society (AIMMS). No build tools or backend required.

## Pages

- `index.html` — Home, including all four committee members
- `mission.html` — Mission
- `steering-committee.html` — Full committee profiles
- `events.html` — Events and working filter buttons
- `contact.html` — Email, mailing address, telephone and email-app contact form

## Steering Committee (order)

1. Sevan Bedrossian — President (`assets/sevan-bedrossian.jpg`)
2. Terrence (Srab) Ortslan — Chairman (`assets/terrence-ortslan.jpg`)
3. Maggi Esho Nshanian — Vice President / Armenia Representative (`assets/maggi-esho-nshanian.jpg`)
4. Shushanik Kerobyan — Steering Committee Member (`assets/shushanik-kerobyan.jpg`)

Shushanik's biography: "Geophysicist engineer with over 25 years of experience in policy development for the mining industry in Armenia."

The four member cards have uniform borders, no special gold outline for Maggi, matching 4:3 portrait frames, and responsive 4-column (desktop), 2-column (tablet), 1-column (mobile) layout.

## Deploy to GitHub Pages

1. Download and unzip the website package.
2. Upload **the files and folders inside the extracted package** to the **root** of your GitHub repository, not into a new subfolder.
3. Your repository root should contain `index.html`, `mission.html`, `steering-committee.html`, `events.html`, `contact.html`, `README.md`, plus `assets/`, `css/` and `js/`.
4. Commit changes to `main`; overwrite the older root-level versions.
5. GitHub repository **Settings → Pages → Deploy from a branch → main / (root)**.
6. Optionally remove obsolete copies of the website in old nested folders after the live site works.

## Functional notes

- The contact form prepares a `mailto:` message in the visitor's email program; it does **not** send email automatically.
- Google Fonts and the Home page background photo are hosted externally and may require Internet access. The Home page has a dark background fallback if its external photo is unavailable.
- Original logo files are preserved alongside the black-and-yellow SVG assets in `assets/`.
- Mobile menu supports closing with Escape, outside clicks, and page navigation; event filters support keyboard controls and pressed states. Without JavaScript, the mobile navigation stays visible, while filters and the contact-form email preparation require JavaScript.
- `index.html` is at ZIP root for GitHub Pages.

## Contact information

- Email: AIMMS301@gmail.com
- Address: CP 99 Succ, St-Jacques, Montreal, Quebec H3C 1C5, Canada
- Canada: +1 (514) 569-1596
- Armenia: +374 95 280377
- LinkedIn: https://www.linkedin.com/company/armeniametallurgysociety/
