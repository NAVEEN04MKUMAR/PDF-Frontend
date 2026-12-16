# PDF Toolkit - Frontend

A React (Vite) web app for everyday PDF tasks: merge, split, reorder, annotate, rewrite, erase, redact, encrypt/decrypt and convert to Word. It also has a small UI for a file-based version-control module (repositories, commits, branches).

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)

## Overview

This is the client for the [PDF-Backend](https://github.com/NAVEEN04MKUMAR/PDF-Backend) REST API. The user picks a tool, uploads a PDF and gets a download link for the result. All processing happens on the backend; the frontend sends `multipart/form-data` requests with axios and shows the `downloadUrl` the API returns. Depending on the backend configuration, that link points to the API's own `/api/download/:filename` route or to Cloudinary.

## Features

- **Merge** 2 to 10 PDFs in the order they are selected.
- **Split** a PDF into one file per page, with a download link for each page.
- **Reorder** pages by typing the new order (for example `3, 1, 2`); pages left out are removed.
- **Annotate**: add a line of text to the last page, with optional position and font size.
- **Rewrite**: cover an area of the last page and write new text over it.
- **Erase**: cover an area of the last page with white.
- **Redact**: build a list of terms and get a text-only PDF where they are replaced with `[REDACTED]`.
- **PDF to Word**: download the extracted text as a `.docx` file.
- **Encrypt / decrypt**: encrypt a PDF with AES-256-CBC, see the key and IV once, decrypt the file again in one click, or upload a `.pdf.enc` file with a saved key and IV.
- **Version control**: create, list and delete repositories; track and commit files; view the commit history; create, switch and delete branches.
- Loading states, disabled buttons until the input is valid, and readable error messages from the API.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React 18 (function components, hooks) |
| Routing | React Router 7 |
| HTTP | axios (one shared instance) |
| Build / dev server | Vite 8 |
| Linting | ESLint 9 (flat config, react, react-hooks) |
| Styling | Plain CSS with custom properties |

## Project structure

```
src/
├── main.jsx              # entry point
├── App.jsx               # routes
├── index.css             # global styles
├── api/client.js         # axios instance (VITE_API_URL), error + FormData helpers
├── hooks/
│   ├── useApiRequest.js  # loading / error / result state for one request
│   └── useBranches.js    # loads branches and the active branch
├── components/           # Layout, ToolPage, file inputs, status message, download link
└── pages/
    ├── Dashboard.jsx     # tool overview
    ├── pdf/              # one page per PDF tool
    └── vcs/              # version-control pages
```

## Backend endpoints used

| Page | Method and path | Response fields used |
| --- | --- | --- |
| Merge | `POST /api/merge-pdf` (`pdf` x N) | `message`, `downloadUrl`, `filename` |
| Split | `POST /api/splitpdf` | `message`, `files[].page/downloadUrl/filename` |
| Reorder | `POST /api/reorder-pdf` (`file`, `order`) | `message`, `downloadUrl`, `filename` |
| Annotate | `POST /api/annotation-text-pdf` | `message`, `downloadUrl`, `filename` |
| Rewrite | `POST /api/rewrite-pdf` | `message`, `downloadUrl`, `filename` |
| Erase | `POST /api/erase-pdf` | `message`, `downloadUrl`, `filename` |
| Redact | `POST /api/redaction-pdf` (`file`, `redactionitems`) | `message`, `downloadUrl`, `filename` |
| PDF to Word | `POST /api/converttodocx` | `message`, `downloadUrl`, `filename` |
| Encrypt | `POST /api/encrypt-pdf` | `message`, `downloadUrl`, `filename`, `keyHex`, `ivHex` |
| Decrypt | `POST /api/decrypt-pdf` (JSON `fileUrl` or uploaded `file`, plus `keyHex`, `ivHex`) | `message`, `downloadUrl`, `filename` |
| Repositories | `POST /api/create-repo`, `GET /api/get-repo`, `DELETE /api/delete-repo/:name` | `message`, `repositories[]` |
| Track / commit | `POST /api/file-upload`, `POST /api/file-commit`, `GET /api/file-commit-history` | `message`, `filehash`, commit list |
| Branches | `GET /api/getbranches`, `POST /api/branch-create`, `/branch-change`, `/branch-delete` | `branches`, `activebranch`, `message` |

## Getting started

### Prerequisites

- Node.js 20.19 or newer and npm
- The [PDF-Backend](https://github.com/NAVEEN04MKUMAR/PDF-Backend) API running (by default on `http://localhost:5002`)

### Install and run

```bash
git clone https://github.com/NAVEEN04MKUMAR/PDF-Frontend.git
cd PDF-Frontend
npm install
cp .env.example .env    # optional; set VITE_API_URL if the API is not on localhost:5002
npm run dev             # http://localhost:5173
```

The backend must allow the frontend's origin in its `CLIENT_ORIGIN` variable (`http://localhost:5173` is the default).

Other scripts:

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint      # ESLint
```

### Environment variables

| Name | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of the PDF-Backend API, without `/api` | `http://localhost:5002` (default) |

Vite inlines `VITE_*` variables at build time, so rebuild after changing them.

### Deployment

`vercel.json` rewrites every path to `index.html`, so client-side routes such as `/merge` work when the app is hosted as a static site on Vercel. Set `VITE_API_URL` to the deployed backend URL in the hosting provider's environment settings.

## What I learned

- Structuring a React app into pages, reusable components and custom hooks instead of repeating the same request code on every page.
- Uploading files with `FormData` and axios, and handling loading and error states.
- Keeping configuration such as the API URL in environment variables instead of hard-coding it.
- Client-side routing with React Router.
- Working with a REST API contract: reading the response fields the backend actually returns.

## Possible improvements

- PDF compression: the backend has no compression endpoint yet, so the page was removed.
- Preview pages before reordering, and pick the annotation position by clicking on the page.
- Add component tests (Vitest + React Testing Library) and a CI workflow.
