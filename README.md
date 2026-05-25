# Waveful Digital Platforms — Website

Marketing site for **Waveful Digital Platforms** (a business name of Onsys Pty Ltd), built with **Next.js 15** (App Router, TypeScript). The contact form sends mail via the **Microsoft Graph API** using app-only authentication against the Onsys Entra tenant.

---

## Project structure

```
waveful-site/
├── app/
│   ├── layout.tsx          ← root layout, fonts, metadata
│   ├── page.tsx            ← the marketing page (sections, copy)
│   ├── globals.css         ← all styling (responsive, themed)
│   ├── Interactive.tsx     ← client-side scroll/reveal/nav behaviour
│   ├── ContactForm.tsx     ← client component, POSTs to /api/contact
│   └── api/contact/route.ts ← server route, validates + sends mail
├── lib/
│   └── graphMail.ts        ← Microsoft Graph sendMail helper (client_credentials)
├── public/
│   └── logo.png            ← brand mark (placeholder — swap with the real logo)
├── .env.example            ← env var template
└── Dockerfile, docker-compose.yml
```

---

## Quick start (local dev)

```bash
npm install
cp .env.example .env.local   # then fill in your Azure values
npm run dev
```

Visit http://localhost:3000.

The contact form will only succeed once the Graph credentials below are filled in **and** the app registration has admin-granted `Mail.Send` (application) permission.

---

## Environment variables

| Variable                    | Purpose                                                      |
| --------------------------- | ------------------------------------------------------------ |
| `AZURE_EMAIL_TENANT_ID`     | Entra ID tenant GUID                                         |
| `AZURE_EMAIL_CLIENT_ID`     | App registration's application (client) ID                   |
| `AZURE_EMAIL_CLIENT_SECRET` | Client secret value (rotate periodically)                    |
| `EMAIL_FROM`                | Mailbox to send from (must exist in the tenant)              |
| `EMAIL_FROM_NAME`           | Display name (informational)                                 |
| `EMAIL_TO` *(optional)*     | Where form submissions are delivered. Defaults to `EMAIL_FROM` |

### One-time Azure setup

1. **Register an app** in Entra ID (Azure Portal → Entra ID → App registrations → New).
2. Under **Certificates & secrets**, create a client secret. Copy the *value* (not the ID).
3. Under **API permissions**, add **Microsoft Graph → Application permissions → `Mail.Send`** and click **Grant admin consent**.
4. The `EMAIL_FROM` mailbox must be a real licensed mailbox in the same tenant. Optionally restrict the app to *only* send-as that mailbox via [application access policies](https://learn.microsoft.com/en-us/graph/auth-limit-mailbox-access).

---

## How the contact form works

1. The form (`app/ContactForm.tsx`) `POST`s JSON to `/api/contact`.
2. `app/api/contact/route.ts` validates input and calls `sendMail()` from `lib/graphMail.ts`.
3. `graphMail.ts` exchanges the client credentials for a Graph access token (cached in-memory until expiry) and POSTs to `https://graph.microsoft.com/v1.0/users/{EMAIL_FROM}/sendMail`.
4. The HTML email includes the site logo as an inline CID attachment and sets **Reply-To** to the submitter's address so you can reply directly.

---

## Production build

```bash
npm run build
npm start            # listens on PORT (default 3000)
```

The build uses Next.js `output: 'standalone'` so the Docker image is minimal — only the bits Next.js needs to run are copied into the final stage.

### Docker

```bash
docker compose up -d --build
```

Visit http://localhost:8080. Env vars are loaded from `.env.local` via `env_file:`. For real deployments inject them as container secrets instead.

---

## Replacing the logo

The current `public/logo.png` is a 512×512 placeholder rendered from the brand palette. To swap it for the real logo, just drop your PNG at the same path — it appears in the header nav, footer, browser favicon, and outgoing emails.

---

## Site content

All copy lives in `app/page.tsx`. Sections are clearly demarcated with `{/* ============== SECTION ============== */}` comments. Colours and type are CSS variables at the top of `app/globals.css`.

---

*Waveful Digital Platforms · A business name of Onsys Pty Ltd · ABN 49 602 081 005*
