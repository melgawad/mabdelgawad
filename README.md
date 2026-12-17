# Mohamed AbdelGawwad Gaber: portfolio

Static site (HTML, CSS, JavaScript). No build step, no framework, no third-party requests.

## Before you publish: set your email

The email address is a placeholder. Run this once, from this folder:

    python3 set-email.py YOUR_ADDRESS

(On Windows use `python` instead of `python3`.) Then open the page and check the Contact section.

## Folder structure

    index.html            All page content
    404.html              Page shown for broken addresses
    set-email.py          One-time email setup
    robots.txt, sitemap.xml, .nojekyll
    assets/css/styles.css Colors, typography, layout
    assets/js/main.js     Menu, pipeline tabs, course filters, active link, copy email
    assets/fonts/         Manrope and Inter (Latin), with licenses
    assets/img/           Portrait, social preview, favicon
    assets/certificates/  Certificate PDFs

## Run locally

    python3 -m http.server 8000

Open http://localhost:8000.

## Deploy to GitHub Pages

    git clone https://github.com/melgawad/mohamedabdelgawwad.git
    cd mohamedabdelgawwad
    git checkout -b redesign
    git rm -r -q .

Copy everything from the extracted folder into the repository, including the hidden .nojekyll file. Then:

    git add -A
    git status              # review the changes
    git commit -m "Redesign portfolio"
    git checkout main
    git merge redesign
    git push origin main

`git rm -r .` removes the old tracked files (the old PDFs now live in assets/certificates/ under shorter names).
Old direct links to those PDFs will stop working. The previous version stays in Git history.

In the repository, under Settings > Pages, keep your current source. It should be "Deploy from a branch",
branch `main`, folder `/ (root)`. Wait a few minutes, then hard-refresh
https://melgawad.github.io/mohamedabdelgawwad/.

To undo: `git revert -m 1 HEAD` if Git made a merge commit, otherwise `git revert HEAD`, then push.

## Editing

- Text: edit index.html.
- Colors: the variables at the top of assets/css/styles.css.
- New certificate: add the PDF to assets/certificates/ and copy one `<li class="cred">` block.
  Set data-category to elastic, kubernetes, redhat, cisco or other.

## Design

| Role | Color | Hex |
|---|---|---|
| Headings, pipeline panel, footer | Espresso | #2B1D14 |
| Technology stack background | Walnut | #4A3324 |
| Links and accents | Bronze | #815025 |
| Highlights on dark | Camel | #D5B98F |
| Featured blocks, tags | Sand | #EADFCB |
| Page background | Linen | #F6F1E8 |
| Alternate sections | Paper | #FDFAF5 |
| Body text | Ink | #33261D |

Text pairs checked range from 5.1:1 to 13:1 contrast (WCAG AA needs 4.5:1).

Typography: Manrope for headings and the role line, Inter for body text, both self-hosted.
