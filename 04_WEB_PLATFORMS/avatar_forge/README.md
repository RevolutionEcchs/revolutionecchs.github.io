# Revolution ECCHS — Avatar Forge

A lightweight, hybrid paper-doll / pixel-rendering character creator with a local-first Asset Commons metadata registry.

## Features in this starter
- Paper and crisp-pixel presentation modes
- Modular body, head, hair, clothing, footwear, and accessory choices
- Recolorable channels
- Character JSON export and browser-local save
- SVG and PNG export
- PNG/SVG asset file selection and provenance registration
- Asset Commons manifest validation and export
- Markdown attribution report
- No build step or required runtime dependency

## Run locally
Because JavaScript modules are used, open the folder with a local static server rather than `file://`.

Python:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000

VS Code: install the free Live Server extension, right-click `index.html`, choose Open with Live Server.

## GitHub Pages
1. Create a public repository named `revolutionecchs-avatar-forge`.
2. Upload the contents of this folder to the repository root.
3. Open Settings → Pages.
4. Select Deploy from a branch, `main`, and `/ (root)`.
5. Save. GitHub Pages will publish the static app.

For embedding, use an iframe pointing to the deployed `index.html` URL:
```html
<iframe src="https://YOUR-USERNAME.github.io/revolutionecchs-avatar-forge/"
        title="Revolution ECCHS Avatar Forge"
        width="100%" height="900" loading="lazy"></iframe>
```

## Data and privacy
Characters and asset metadata are stored in browser localStorage. They are not uploaded to a server. Export JSON and manifest files for backups or transfer. Clearing browser site data can remove local saves.

## Asset licensing
The bundled demo character artwork is original project demonstration artwork. It is not an LPC asset pack and does not claim affiliation with LPC, City of Heroes, WildStar, Fallout, Fortnite, or South Park.

Third-party artwork is not bundled. Import only artwork you have permission to use. Preserve title, creator, source, license, and modification information. Read `commons/README.md` before contributing.

## Current limitations
- The Asset Commons is a local metadata registry, not yet a hosted multi-user marketplace.
- Imported PNG/SVG files are registered with metadata, but this starter does not yet composite arbitrary uploaded artwork into the character.
- ZIP pack extraction, moderation, remote synchronization, and collaborative publishing are future milestones.
- Pixel mode changes SVG rendering to crisp edges; a dedicated sprite-sheet renderer and animation pipeline are planned.

## License
Application source: MIT. See `LICENSE`. Individual third-party assets, if later added, retain their own licenses.
