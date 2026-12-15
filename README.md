# TNPSC AE (Electrical) Study Hub

Static site (plain HTML/CSS/JS, no build step) for the TNPSC Assistant Engineer (Electrical) exam, paper code 400.

Features: 90-day plan, syllabus with formulas and YouTube links, formula flashcards, 500-question bank with explanations, practice mode, timed mock tests (up to 200 Q), unit/topic analysis with projected score, mistake notebook, private PDF shelf, backup/restore.

## Publish free on GitHub Pages
1. Create a new **public** repo on github.com (e.g. `tnpsc-ae-hub`).
2. Upload everything in this folder (keep `.nojekyll`), or:
   ```
   git init && git add . && git commit -m "Study hub"
   git branch -M main
   git remote add origin https://github.com/<you>/tnpsc-ae-hub.git
   git push -u origin main
   ```
3. Repo **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save**.
4. Site opens at `https://<you>.github.io/tnpsc-ae-hub/` in about a minute.

## Notes
- Progress is stored in each browser (localStorage). Use **Settings → Download backup** regularly.
- Do NOT commit textbooks or TN Group-4 PDFs to the public repo (copyright). Use the **PDFs** page: files stay in your browser only.
- Add questions: in the app (Questions → Add / Import), or edit `data/qb_*.js` using `Q(unit, topic, 'E|M|H', "question", [4 options], answerIndex, "explanation")`.
- Unit numbers: 1–10 technical, 11–18 General Studies/Aptitude/Tamil.
