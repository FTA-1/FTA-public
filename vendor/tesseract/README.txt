FTA SnapLog local OCR vendor assets

Runtime: Tesseract.js 7.0.0 (Apache-2.0)
Core: tesseract.js-core 7.0.0 (Apache-2.0)
English model: tesseract-ocr/tessdata_fast at commit
87416418657359cb625c412a48b6e1d6d41c29bd (Apache-2.0)

The six core .wasm.js variants are the files selected by the v7 browser
worker's feature detection. They are kept same-origin for offline-capable use.
Do not replace them with an unpinned CDN dependency.
Update only through the reviewed vendor workflow.
