# Acxelin Quantum website

Static, responsive website source for Acxelin Quantum. The visual system uses a gold/yellow, white, grey and warm ink palette to express protection, trust and quantum-safe infrastructure.

## Pages

- `/index.html` — homepage, solution-accelerator portfolio, ecosystem diagram, QCertificate/QGuard comparison, services and demo CTA.
- `/about.html`, `/solutions.html`, `/industries.html`, `/services.html`, `/contact.html` — proposed site-map pages.
- `/sitemap.html` — complete category and bullet-point directory.
- `/privacy.html`, `/terms.html`, `/cookies.html`, `/faq.html`, `/research-papers.html` — Quantum-specific legal, FAQ and research placeholder pages.
- `products/`, `solutions/`, `services/`, `technologies/`, `ecosystem/`, `resources/`, and `company/` — separate entry pages for each sitemap bullet. These route into a shared capability renderer so messaging and contact behavior stay consistent.
- `/confidentialvm.html` — canonical Confidential VM product URL (`acxelinquantum.com/confidentialvm`).
- `/quantum/qcertificate.html`, `/quantum/qguard.html`, `/quantum/quantumreadiness.html`, `/quantum/qipvpn.html` — canonical quantum product URL pattern (`acxelinquantum.com/quantum/{product_name}`). The QCertificate redirect preserves the detailed page under `/products/qcertificate.html`.

## Solution accelerator positioning

QCertificate is a separately licensed, self-managed private PQC Certificate Authority. It is distinct from QGuard (TLS/mTLS edge gateway). QCertificate covers ML-DSA 44/65/87 and SLH-DSA pathways, ACME/EST, issuance, renewal, revocation, CRL/OCSP, key storage options, console operation and audit evidence.

The copy intentionally does not imply public browser trust or FIPS 140-3 validation. The standalone accelerator packaging is newly requested and should be confirmed during implementation and commercial scoping.

## Source basis

The QCertificate pilot language and governance cues use slides 8–10 of the attached PQC presentation: baseline/integrate/validate/decide, evidence/repeatability/expansion/recurring service, and explicit executive/technical/commercial/steering decision rights.

## Run locally

No build step is required. Open `index.html` directly in a browser, or serve this folder with any static file server. All diagrams are inline SVG and the site has no external runtime dependency.

The complete page set is linked through the homepage header, the site map and the shared multi-column footer. The footer uses Quantum-specific Explore, Solutions, Company and Follow groups; it does not include Acxelin Growth or Accelerate Growth links.

## Inquiry flow

Every capability entry routes to the contact form with a prefilled subject and description. The visitor must provide name, company email, mobile phone, company website and description; all fields remain editable. The static form uses a `mailto:` handoff until a server-side form endpoint is selected.

## Product access gate

`product-gate.js` shows only a short "Step inside" form; the product walkthrough video is added to the page only after the visitor submits name, company email (free-mail domains are rejected), mobile phone and company website. The lead is handed off by `mailto:` until `FORM_ENDPOINT` in that file is set to a server endpoint (JSON POST). Unlocking is remembered per product in `localStorage`. This is a client-side gate only: the MP4 files are still publicly reachable by URL, so real access control needs a server.

## Shared header

`footer.js` builds the header navigation and the mobile menu on every page, so the nav stays identical site-wide.
