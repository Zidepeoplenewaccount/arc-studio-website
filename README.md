# ARC Studio Website

Responsive black-and-white static website for ARC Studio, a Lagos-based Business Growth Agency serving businesses across Nigeria.

## Project files
- `index.html`: all content, nine service divisions, ten industries, portfolio placeholders and enquiry form.
- `styles.css`: responsive layouts and visual system.
- `script.js`: mobile navigation and Formspree submission handling.
- `assets/favicon.svg`: ARC monogram.
- `.github/workflows/pages.yml`: GitHub Pages deployment workflow.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Formspree setup — not connected yet
The form currently uses `https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID`. It is intentionally not presented as operational.

1. Create a form at https://formspree.io/ for arcstudiong@gmail.com.
2. Verify the receiving email address.
3. Copy the endpoint Formspree provides (format `https://formspree.io/f/xxxxxxxx`).
4. Replace the placeholder in the form `action` attribute in `index.html`.
5. Commit the change and submit a real test enquiry.
6. Confirm delivery to the inbox before announcing the form as live.

The form includes required fields, browser email validation, a honeypot field, and success/error feedback.

## GitHub Pages
1. Open repository **Settings → Pages**.
2. Select **GitHub Actions** as the build and deployment source.
3. Push to `main` or manually run the workflow under Actions.
4. Wait for a successful workflow; the published URL appears under Settings → Pages.

No backend, database or paid hosting is required.

## QServers custom domain
After purchasing/choosing the domain:
1. Enter the exact domain in **Settings → Pages → Custom domain**.
2. Configure QServers DNS using the records GitHub provides for the chosen apex or www hostname.
3. For an apex plus www setup, GitHub commonly recommends A/AAAA records for the apex and a CNAME for www pointing to `Zidepeoplenewaccount.github.io`. Confirm the exact records in GitHub's current custom-domain instructions.
4. Wait for DNS propagation, then enable **Enforce HTTPS**.

Do not add a CNAME file until the final domain is known.

## Portfolio
Three cards are clearly marked editable placeholders, not real client work. Replace them with approved client logos, actual business names, industry, delivered services, project images and verified outcomes. Do not publish invented results or testimonials.

## Before launch
- [ ] Add and test the real Formspree endpoint.
- [ ] Replace or remove portfolio placeholders.
- [ ] Confirm the final domain and configure DNS.
- [ ] Add a real Open Graph image and update its metadata URL.
- [ ] Check all contact details and send a test enquiry.
- [ ] Confirm the Pages workflow succeeds and HTTPS is enabled.

© 2026 ARC Studio. All Rights Reserved.