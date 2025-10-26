# CleanMind AI - Frontend (Next.js)

This is the frontend for the CleanMind AI demo application (Next.js App Router).
Style: Minimal clean white interface.

## How to run locally

1. Install dependencies
```bash
npm install
```

2. Run development server
```bash
npm run dev
```

3. Visit http://localhost:3000

## Notes

- The frontend expects a backend API at http://localhost:8000 with endpoints:
  - POST /upload
  - POST /parse-instructions
  - POST /clean
  - GET /download/{file_id}

Update the URLs in `app/dashboard/page.tsx` and `app/clean/page.tsx` after deploying your backend.
