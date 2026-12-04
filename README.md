# Attention Sovereignty

**The Attention Sovereignty Movement**

> Own your money. Own your data. Own your attention.

An independent, early-stage research project exploring intentional digital content that respects your time. Bitcoin-first. Privacy-first. Human-first.

---

## Project Overview

This is a fully static website and interactive proof of concept for the Attention Sovereignty movement. It is built to be deployed as a **Nsite** via Nostr and Blossom, with no server-side runtime required.

### What it includes

- **Movement landing page** — manifesto, three pillars of sovereignty, the problem statement
- **Interactive product demo** — a finite, session-based content experience (no autoplay, no infinite scroll)
- **Research survey** — 9-question survey with local draft storage and optional HTTPS submission
- **Early-access signup** — optional email or npub collection, separate from the survey
- **Founding creator interest form** — for creators interested in an alternative content economy
- **Privacy section** — honest disclosure of what data is and is not collected

---

## Technology Stack

- React 19 + TypeScript
- TailwindCSS 4 (via Shakespeare CDN runtime)
- Vite
- No backend required at runtime

---

## Local Development

```bash
npm install
npm run dev
```

Runs the development server at `http://localhost:8080`.

---

## Production Build

```bash
npm run build
```

Output is written to `dist/`. The build is fully static — no server required at runtime.

---

## Configuration

All operator-configurable settings live in one file:

**`src/config/site.ts`**

| Field | Purpose |
|---|---|
| `NOSTR.npub` | The project's public Nostr key (npub). Never put a private key here. |
| `NOSTR.profileUrl` | Direct URL to the project's Nostr profile (overrides npub if set). |
| `CONTACT.email` | Public contact email (leave empty to hide). |
| `SUBMISSIONS.endpoint` | HTTPS URL for form submissions (see below). |
| `ASSETS.hero` / `ASSETS.logo` | Relative paths to artwork in `public/img/`. |

### Social preview (og:image)

The `og:image` and `og:url` meta tags need **absolute URLs** and cannot be set until after deployment. Add them to `index.html` once you have your Nsite URL.

---

## Survey Data Limitations

This site is **fully static**. It has no backend of its own.

### Current state (demo mode)

When `SUBMISSIONS.endpoint` is empty (the default), every form runs in **demo mode**:

- Nothing is transmitted to anyone.
- Survey draft answers are saved in the user's browser local storage only.
- Users can export their answers as JSON or copy them to the clipboard.
- The UI clearly labels this as demo mode on every form.

### Enabling real submissions

Set `SUBMISSIONS.endpoint` to an HTTPS URL that accepts a JSON POST. You can also set it at build time:

```bash
VITE_SURVEY_ENDPOINT=https://your-endpoint.example.com npm run build
```

Survey answers, creator interest forms and early-access contacts are always submitted as **separate requests** so anonymous research answers are never linked to a contact address.

Answers are **never published as public Nostr events**.

---

## Nsite Deployment

Nsite serves a static site from a Nostr identity and Blossom file servers.

1. Build the project: `npm run build`
2. Deploy the contents of `dist/` to your Nsite using the nsite CLI or a compatible tool.
3. After deployment, add your absolute Nsite URL to `index.html`:
   ```html
   <meta property="og:url" content="https://your-nsite-url">
   <meta property="og:image" content="https://your-nsite-url/img/og.webp">
   ```
4. Rebuild and redeploy.

### Known Nsite limitations

- The Shakespeare build platform generates **absolute `/` paths** for the main JS bundles (`/main-*.js`, `/shakespeare_tailwindcss@4-V2GODB6K.js`). These will only resolve correctly when served from the root of a domain. If your Nsite gateway serves the site from a subdirectory, these paths will break. This is a platform constraint, not a code issue.
- The `manifest.webmanifest` link uses a **relative path** (`href="manifest.webmanifest"`) and resolves correctly on any gateway.
- Favicon and image paths are relative and work correctly.

---

## Artwork

Artwork lives in `public/img/`:

| File | Purpose |
|---|---|
| `hero.webp` | Hero section background (1600×900 px, WebP) |
| `logo.webp` | Circular logo / avatar (512×512 px, WebP) |

To replace either asset, overwrite the file and update `src/config/site.ts` if the filename changes.

---

## Privacy and Legal Requirements

**Before making this site public, the operator must:**

1. Complete the privacy section in `src/components/site/Legal.tsx` with accurate operator details and applicable legal notices for their jurisdiction.
2. Have the privacy text reviewed by a qualified legal professional.
3. Add any legally required imprint or legal notice for their country.
4. Set the `og:image` and `og:url` meta tags to absolute URLs after deployment.
5. Decide on a survey submission endpoint and document their data processing practices.

The current privacy section is a **draft template**, not a finished legal document.

---

## Security Notes

- No secrets, API keys or private keys belong in this repository. The git config and credentials are stored separately by the Shakespeare platform and are **never committed**.
- The `VITE_SURVEY_ENDPOINT` environment variable is the only runtime secret. It should be treated as semi-public (it ends up in the client bundle) — use it only with an endpoint that expects public internet traffic.
- Source maps (`.map` files) are generated by the Shakespeare build platform regardless of `sourcemap: false` in `vite.config.ts`. They expose TypeScript source. Consider whether to include them in a production Nsite deployment.
- The Tailwind CDN runtime (`esm.sh`) makes network requests that CDN can observe. This is documented in the privacy section.

---

## License

MIT — see `LICENSE`.

Built with [Shakespeare](https://shakespeare.diy).
