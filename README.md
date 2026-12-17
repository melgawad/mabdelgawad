# Mohamed AbdelGawwad Gaber: portfolio

Static site (HTML, CSS, JavaScript). No build step, no framework, no third-party requests.

## Contact email

The public address is moaelgawad@gmail.com. To change it, edit the four `mailto:` links and the
`data-copy` value in index.html (set-email.py only works on the original placeholder).

## Folder structure

    index.html            All page content
    404.html              Page shown for broken addresses
    set-email.py          One-time email setup
    robots.txt, sitemap.xml, .nojekyll
    assets/css/styles.css Colors, typography, layout
    assets/js/main.js     Menu, scroll reveal, typed role, count-up stats, pipeline tabs,
                          course filters, card spotlight, active link, progress bar, copy email
    assets/fonts/         Manrope and Inter (Latin), with licenses
    assets/img/           Portrait (portrait-400/768.webp: background removed, transparent),
                          original photo (profile.jpg), social preview, favicon
    assets/certificates/  Certificate PDFs
    assets/certificates/previews/  One WebP image per PDF, shown in the in-page viewer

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
- New certificate: add the PDF to assets/certificates/, create its preview, and copy one `<li class="cred">` block.
  Set data-category to elastic, kubernetes, vmware, redhat, cisco or other.
  Create the preview (needs poppler-utils and Pillow):

      pdftoppm -png -singlefile -scale-to-x 2000 -scale-to-y -1 assets/certificates/NAME.pdf /tmp/NAME
      python3 -c "from PIL import Image; Image.open('/tmp/NAME.png').convert('RGB').save('assets/certificates/previews/NAME.webp', quality=82)"

  The link needs both `href="assets/certificates/NAME.pdf"` and `data-preview="assets/certificates/previews/NAME.webp"`.

## Sections

Home (hero and key stats), About (with the interactive observability pipeline), Experience,
Skills and technology stack, Projects, Certifications and education, Contact.

## Motion and accessibility

Animations are CSS transitions driven by IntersectionObserver. They are switched off for visitors
who set "reduce motion" in their system, and all content stays visible if JavaScript is disabled.
Layouts: desktop (over 1040 px), tablet (620 to 1040 px), mobile (under 620 px).

## Design

| Role | Color | Hex |
|---|---|---|
| Headings, dark panels | Espresso | #2B1D14 |
| Secondary text, gradients | Walnut | #4A3324 |
| Links and accents | Bronze | #815025 |
| Gradient accents | Copper | #A86B35 |
| Highlights on dark | Camel | #D5B98F |
| Featured blocks, tags | Sand | #EADFCB |
| Page background | Linen | #F6F1E8 |
| Alternate sections | Paper | #FDFAF5 |
| Body text | Ink | #33261D |

Text pairs checked range from 5.1:1 to 13:1 contrast (WCAG AA needs 4.5:1).

Typography: Manrope for headings and the role line, Inter for body text, both self-hosted.
