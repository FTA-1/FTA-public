# FTA SnapLog Preview (developer test only)

URL: https://fta-1.github.io/FTA-public/snaplog-preview/

- This is a separate preview page; it is not linked from the production app.
- Supabase auth/cloud sync is removed from this preview.
- Local app state uses the separate localStorage key `fta_snaplog_preview`.
- Images and OCR text stay in the browser; do not upload real account statements or sensitive screenshots to any other service.
- First OCR use downloads the pinned Tesseract runtime/core/language assets from this same GitHub Pages site. The preview service worker caches them for later offline testing.
- Test only closed-trade detail screenshots. One screenshot produces one draft.
- Do not use this preview for real journal records or trading decisions.
