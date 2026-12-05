ENGINEERING PORTFOLIO TEMPLATE

Quick start
1. Open dist/index.html directly for the portfolio. No build or install is required.
2. For automatic refresh while editing, run: node preview.cjs
3. Open http://127.0.0.1:4173/ in your browser.
4. The optional browser editor is at http://127.0.0.1:4173/editor.html.

Files to edit
- dist/index.html: page content, education, experience, and the gallery.
- dist/styles.css: colors, typography, responsive layouts, and print styles.
- dist/script.js: your name, contact links, resume path, project details, and interactions.
- dist/assets/: original SVG placeholder artwork. Replace with your own images.

Personalize
1. Set your name in the PORTFOLIO object in script.js. For no-JavaScript visitors,
   also replace "Your Name" in index.html's title and both name labels.
2. Add a real email and complete https:// LinkedIn/GitHub URLs in PORTFOLIO.
3. Place your actual resume PDF in dist/assets and set resumePath to "assets/resume.pdf".
4. Replace illustrations and update their alt text. The supplied images are concept
   artwork, not actual board layouts, manufacturing files, or project photographs.
5. Update PROJECTS in script.js with your role, dates, specs, and verified outcomes.
6. Complete education and service details in index.html. No rank, dates, awards,
   software proficiency, measurable results, or source links were invented.

Interactions
- Gallery category filters; native accessible project dialogs; keyboard Escape closes.
- Responsive mobile navigation with Escape and outside-click dismissal.
- Contact uses email and profile links only; no contact form.
  A configured email button opens the visitor's email app.
  There is no backend, submission database, analytics, or tracking.
- Unconfigured contact and resume buttons explain how to supply the missing details.

Browser editor
- HTML, CSS, and JS tabs share an adjustable live preview.
- Edits are held in memory. They are not written to disk or published automatically.
- Use "Download changes" to save all three source files as a single JSON backup.
- Use "Download file" for the selected HTML, CSS, or JS source file. Save exported
  files into dist/ alongside assets/. To restore a backup, use "Import changes".
- Reset restores the original files served by this site after confirmation.
- Preview code runs in a sandboxed frame. Some browser actions, including opening
  new windows and email apps, must be tested in the standalone portfolio page.

Deploy elsewhere
Upload the contents of dist/ to any static host. No package manager is required.
Keep the assets folder beside index.html. The browser editor requires HTTP(S).
Remove editor.html and editor.js from the deployed copy if you do not want to offer
the editor. It edits only the visitor's local preview and cannot change this site.

Accessibility and privacy
Semantic landmarks, labeled controls, a skip link, focus indicators, native dialog
focus containment, reduced-motion support, and a print layout are included.
All portfolio assets are local. No third-party fonts, scripts, or network calls.
