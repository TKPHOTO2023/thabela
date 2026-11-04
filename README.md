# Thabela Inc. Attorneys — Website

Static website for **Thabela Incorporated Attorneys** (Johannesburg), built from the firm's company profile.
*Justice. Integrity. Excellence.*

## Pages

| Page | File | Contents |
|------|------|----------|
| Home | `index.html` | Hero featuring the office reception, key facts, firm intro, six practice areas, office feature, how we work, client engagement gallery, client references |
| About Us | `about.html` | Who we are, values, director profile, full team, relevant experience, quality controls |
| Services | `services.html` | Detailed sections for all six practice areas, each linking to a pre-filled enquiry |
| Contact Us | `contact.html` | Phone/email cards, principal contact, enquiry form, Google Map of Klamson Towers |

## Structure

```
assets/
  css/styles.css      Design system (navy + gold palette from the company profile)
  js/main.js          Sticky header, mobile menu, scroll reveal, enquiry form
  img/                Logo, office reception photo, team and practice photos
scripts/
  localize-stock-images.sh   Optional: self-host the Freepik stock photos
```

No build step or dependencies. Open `index.html` in a browser, or deploy the folder to any static host
(GitHub Pages, Netlify, Vercel, cPanel hosting, etc.).

## Brand

- Navy `#081536` / `#0c1d47` / `#13296a`, Gold `#c49a45` (gradient `#ead39a → #a8802f`), Cream `#fbf8f1`
- Headings: Playfair Display · Body: Inter (Google Fonts)

## Images

- **Logo:** `assets/img/logo.png` (taken from the company profile). To use the official logo files, replace
  `logo.png`, `logo-180.png` (180×180) and `favicon.png` (64×64), keeping the same filenames.
- **Office, team and practice photos:** from the company profile and the supplied reception image.
- **Stock photos:** free-licence photos from Freepik (Magnific), currently loaded from the Freepik CDN.
  The footer credits Freepik as the free licence requires. To host them yourself, run
  `bash scripts/localize-stock-images.sh`.

## Enquiry form

The contact form validates the fields, then opens the visitor's email app with the enquiry addressed to
`thabela@inc-law.co.za` (cc `thabelapc@icloud.com`). To receive submissions directly instead, point the form at
a form service (e.g. Formspree, Netlify Forms) or a server endpoint.
