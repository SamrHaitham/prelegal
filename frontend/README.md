# Mutual NDA Creator

A Next.js prototype for Jira PL-1. The user fills in the key terms of a mutual NDA, sees the completed agreement live, and downloads it as a PDF. Everything runs in the browser; there is no backend.

The agreement is the [Common Paper Mutual NDA, Version 1.0](https://commonpaper.com/standards/mutual-nda/1.0/), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The form fills in its Cover Page, and the Standard Terms are included verbatim.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # Vitest unit and component tests
npm run lint
npm run build
```

## Layout

- `src/lib/nda.ts`: form data model, defaults, and the Cover Page values shared by the preview and the PDF
- `src/lib/standardTerms.ts`: Common Paper Standard Terms text
- `src/components/NdaForm.tsx`: the form
- `src/components/NdaDocument.tsx`: on-screen preview
- `src/components/NdaPdf.tsx`: PDF layout (`@react-pdf/renderer`)
- `src/components/DownloadPdfButton.tsx`: builds the PDF on demand and downloads it
