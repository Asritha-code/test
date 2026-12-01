# Semantic model metadata check

Grades a Power BI semantic model on descriptions, ownership and governance.
Runs entirely in the browser, so nothing is uploaded, and the model is never changed.

Load a `model.bim`, or a whole `.pbip` project folder, then enter the facts that live in the
Power BI service (endorsement, owner, sensitivity label). A `.pbix` cannot be read in the browser:
export `model.bim` from Tabular Editor (File > Save As) or use the Python script.

## Publish on GitHub Pages

1. Create a new repository on GitHub (public, or private if your plan supports Pages for private repos).
2. Upload everything in this folder to the `main` branch. Keep the `.github` folder.
3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Push to `main` (or open the **Actions** tab and run "Deploy to GitHub Pages"). After about a minute the site is live at
   `https://<your-user>.github.io/<repository-name>/`.

Every later push to `main` redeploys automatically.

## Run locally

```
npm install
npm run dev        # http://localhost:5173
npm run build      # output in dist/
```

Needs Node 18 or newer.

## Change the rules

All rules, thresholds and wording are in `src/ModelMetadataCheck.jsx`:
`DEFAULT_CFG` holds the limits, minimum description lengths and the self-explanatory column list;
`RULE_FUNCS` holds one function per rule.
