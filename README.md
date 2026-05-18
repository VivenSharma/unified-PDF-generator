# Unified Document Generator

Single Next.js service for choosing one of the three existing deployed PDF generators and calling it from one UI/API.

## What Was Added

- `lib/branding/config.ts` maps each `generatorId` to name, logo, colors, and font.
- `lib/generators/acharya1.ts`, `acharya2.ts`, and `acharya3.ts` translate one unified input into each generator API payload.
- `lib/generators/index.ts` dispatches requests by `generatorId`.
- `app/api/generate/route.ts` accepts one programmatic request shape and returns `application/pdf`.
- `app/generator/page.tsx` provides a visual selector, template selector, dynamic form, loading state, and PDF opening behavior.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open:

```text
http://localhost:3000/generator
```

## Environment Variables

The discovered deployed API routes are:

- Quotation Generator: `https://pdf-generator-quotation-j1l7.vercel.app/api/utils/generate-quotation`
- Biophilic Estimate Builder: `https://biophilic-estimate-builder.vercel.app/api/utils/generate-biophilic-estimate`
- KV Estimate Generator: `https://kv-estimate-pdf-generator.vercel.app/api/utils/generate-estimate`

These are configured in `.env.local`:

```env
GENERATOR_1_URL=https://your-deployed-app.com/api/utils/generate-quotation
GENERATOR_1_AUTH_HEADER=
GENERATOR_1_RESPONSE_MODE=pdf-buffer
```

Use one of these response modes:

- `pdf-buffer`: the generator returns a raw PDF response body.
- `pdf-url`: the generator returns JSON like `{ "url": "https://..." }` or `{ "pdfUrl": "https://..." }`.
- `base64`: the generator returns JSON like `{ "base64": "..." }`, `{ "pdfBase64": "..." }`, or `{ "data": "..." }`.

Repeat the same pattern for `GENERATOR_2_*` and `GENERATOR_3_*`.

If an API needs a non-Authorization header, put it in `Header-Name: value` form:

```env
GENERATOR_2_AUTH_HEADER=x-internal-api-key: your-secret
```

## Discovered Source Contracts

Generator 1, from `-PDF-Generator-Quotation-main`, expects:

```json
{
  "companyHeader": { "name": "Name", "designation": "Role", "department": "Dept" },
  "client": { "name": "Client", "date": "2026-05-19" },
  "quotationTitle": "Blade Grass Lawn Installation - 3000 Sqft",
  "specifications": { "Type": "Natural Blade Grass", "Area": "3000 Sqft" },
  "items": [{ "slNo": 1, "item": "Vermicompost", "unit": "Kg", "quantity": "1000 Kg", "rate": "15 / Kg", "amount": 15000 }],
  "grandTotal": 15000,
  "workIncludes": ["Ground cleaning"],
  "paymentTerms": [{ "label": "80% Advance", "description": "Before work starts" }],
  "deliveryTimeline": "10-15 working days",
  "validityPeriod": "15 days"
}
```

Generator 2, from `biophilic-estimate-builder`, expects:

```json
{
  "clientName": "Client",
  "siteAddress": "Address",
  "projectName": "Project",
  "estimateDate": "2026-05-19",
  "projectRef": "KV/EST/001",
  "lineItems": [{ "zone": "Balcony", "itemName": "Planter", "qty": 1, "unit": "pcs", "rate": 500 }],
  "extraCharges": [{ "description": "Transport", "amount": 100 }],
  "paymentSchedule": [{ "pct": "50%", "label": "Upon Confirmation", "amount": 300 }],
  "whatsIncluded": ["Installation"],
  "notIncluded": [],
  "bankingDetails": { "accountHolder": "Name", "bank": "Bank", "accountNo": "000", "ifsc": "IFSC" },
  "signatory": { "name": "Name", "title": "Title", "contact": "Contact" }
}
```

Generator 3, from `KV_ESTIMATE-PDF-GENERATOR-main`, expects the sample shape in `samples/debopriya-estimate.json`:

```json
{
  "client": { "name": "Client", "address": "Address", "project": "Project" },
  "estimate": { "number": "KV/EST/001", "date": "2026-05-19", "validUntil": "2026-06-19" },
  "items": [{ "product": "Bamboo Pillar", "qty": 60, "unit": "feet", "rate": 80 }],
  "charges": { "installation": { "label": "Installation", "amount": 2560 } },
  "gstPercent": 18,
  "terms": ["50% advance"]
}
```

## API Usage

```http
POST /api/generate
Content-Type: application/json
```

```json
{
  "generatorId": "quotation",
  "data": {
    "documentNumber": "INV-001",
    "documentDate": "2026-05-19",
    "clientName": "Client Name",
    "projectName": "Project Name",
    "amount": "25000"
  }
}
```

The response is streamed back as:

```http
Content-Type: application/pdf
```

## Where To Paste Real API Shapes

Edit only these translation functions:

- `lib/generators/acharya1.ts`
- `lib/generators/acharya2.ts`
- `lib/generators/acharya3.ts`

Each file has a `toAcharya*Payload()` function. The current mappings are based on the contracts discovered in the three folders. Once you have the real production API contracts, adjust only these mapper functions if the deployed versions differ.

## Branding

Edit `lib/branding/config.ts` after you paste the company branding rules/design MDs. Replace:

- `name`
- `logoUrl`
- `primaryColor`
- `secondaryColor`
- `fontFamily`

For production, if branding must come from a DB, keep this file as the fallback/default shape and replace `getBranding()` with a DB lookup.
