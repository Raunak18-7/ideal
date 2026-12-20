# IDEAL starter (zero-build Vanilla JavaScript)

## What this version does
- Six-stage guided workflow foundation
- Category detection for digital, 3D object, interior, graphic and other ideas
- Category-specific defaults
- Editable specification
- Transparent 10-point completeness checklist (not an AI judgement)
- Prompt compiler, Markdown brief and JSON export
- Local browser persistence, project list, delete, undo and redo
- No npm, framework, API key or paid service required

## Run locally
1. Extract this folder.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use VS Code's Live Server extension.
4. If using Python, open VS Code Terminal in this folder and run:
   - Windows: `py -m http.server 8000`
   - macOS/Linux: `python3 -m http.server 8000`
5. Visit `http://localhost:8000`.

Do not open the file by double-clicking if browser storage or module features behave oddly; use the local server URL.

## Deploy with GitHub Pages
1. Create a public GitHub repository named `ideal` (or another name).
2. Upload the contents of this folder, not the outer ZIP.
3. In repository Settings → Pages, select "Deploy from a branch".
4. Choose branch `main` and folder `/ (root)`, then Save.
5. Wait for the Pages deployment and open the URL shown on that page.
6. Every commit to the selected branch updates the site after deployment.

## Important limitations
This is a client-side prototype. It does not call an AI model, analyse uploaded reference images, generate images/3D models, or sync projects across devices. Projects live in the current browser's localStorage. Do not add secret API keys to frontend JavaScript. A future AI integration needs a secure backend/serverless function.

## Suggested next upgrades
1. Add guided questions per category rather than asking every category the same generic fields.
2. Add import-project JSON and a manual backup/restore button.
3. Add tests for subject extraction, category detection, constraint deduplication and prompt output.
4. Add optional AI through a backend proxy only after defining a budget and privacy policy.
5. Add image analysis and actual asset generation as separate integrations; do not imply they work until connected.
