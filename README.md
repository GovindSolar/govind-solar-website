# Govind Solar website

A fast, mobile-first website for Govind Solar, Jaipur. It is plain HTML, CSS and JavaScript with no build step, so it publishes on GitHub Pages or Vercel as it is.

## What is in the folder

| Path | What it is |
|---|---|
| `index.html` | The page itself |
| `css/styles.css` | All the styles, written for phones first |
| `js/main.js` | Menu, estimator, gallery and lightbox, WhatsApp forms and the other interactive parts |
| `js/site-content.js` | Your own reviews, figures, credentials and project photos. Empty for now (see below) |
| `assets/brand/` | The Govind Solar logo mark, favicon and phone home-screen icon |
| `assets/brands/` | Logos of the equipment brands shown in "Brands & Technology We Work With" |
| `assets/img/` | Photos, in WebP, each saved in two or three sizes |
| `Logo.jpeg` | The original logo file, kept as the source. The page does not load it |

## Publish with GitHub Pages

1. Sign in to GitHub and create a new **Public** repository, for example `govind-solar-website`.
2. Upload everything in this folder to the repository's root: `index.html`, the `css`, `js` and `assets` folders, and this `README.md`. Do not upload only the HTML file.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait a few minutes. GitHub shows the live address in the Pages section.

## Publish on Vercel

Vercel's free Hobby plan is for personal, non-commercial use only. A business site like this one needs the paid Pro plan.

1. Put this folder in a GitHub repository. It can be public or private.
2. Sign in at vercel.com with GitHub, choose **Add New → Project** and import the repository.
3. Leave the framework preset as **Other**, with no build command and no output directory, and click **Deploy**.
4. From then on, every change pushed to the repository's main branch goes live by itself.

The fonts load from Google Fonts. If they cannot load, the page falls back to the device's own fonts and still works.

## How enquiries work

- Both forms (the consultation form at the top and the enquiry form under "Let's talk solar") open WhatsApp to **+91 85049 85111** with the visitor's details already typed in. The visitor still has to press **Send**.
- On phones WhatsApp opens straight in the app. On computers it opens WhatsApp Web in a new tab.
- The estimator's "Send estimate on WhatsApp" button works the same way and says clearly that the figures are an estimate.
- Nothing is stored on the website. Every enquiry arrives only as a WhatsApp message.

## Adding your own reviews, figures, credentials and projects

The "Why talk to Govind Solar" section has three hidden blocks: **In numbers**, **Registrations and credentials** and **What customers say**. The gallery can also show your own installations. Each one stays hidden until you add a real entry in `js/site-content.js`, so visitors never see an empty box.

- Add only what is true and you can back up: a review a customer gave and agreed to share, a registration you can show, a number you can prove.
- Never copy reviews from other websites and never make anything up.
- Examples of each entry are written at the top of `js/site-content.js`. Copy the shape, fill in your details and save.
- For your own project photos, save two WebP sizes (about 800 and 1600 px wide) in `assets/img/projects/` and list them under `projects`. They appear first in the gallery with a "Govind Solar project" badge and their own filter button. The gallery note then mentions them automatically.

## The solar estimator

It turns a monthly bill into a suggested system size, roof area, monthly generation and possible savings. It always shows ranges, says it is not a quote or a guarantee, and lists every assumption under "How this estimate works".

- Usage = monthly bill ÷ rate per unit.
- Generation is 3.5 to 4.5 units per kW per day, over 30 days. The suggested size uses 4 units, the cautious middle.
- About 100 sq ft of shadow-free roof per kW. If a roof area is entered, the size is kept within it.
- Savings count only the units the customer uses now.

The numbers are set near the start of the estimator code in `js/main.js` (`ASSUMED_YIELD`, `YIELD_LOW`, `YIELD_HIGH`, `SQFT_PER_KW`, `DAYS`). If you change one, change the matching sentence in "How this estimate works" in `index.html`, so the page keeps saying exactly how the figures are worked out.

## Brand logos

The section shows the logos of Tata Power Solar, Adani Solar, INA Solar (Insolation Energy), Polycab, Waaree Energies, Livguard and Eastman.

- The logos are each company's own artwork, not redrawn. INA Solar, Livguard and Waaree come unchanged from their official websites. Adani Solar and Eastman come from their official websites, and Polycab and Tata Power Solar from Wikimedia Commons; these four were only trimmed of empty margins.
- They are trademarks of their owners. The page says they identify brands of equipment you work with and that showing them does not imply partnership, authorisation or endorsement.
- Do not call any of these companies a partner, authorised dealer or certified partner unless you have that relationship in writing.
- To remove a brand, delete its line in `index.html` from **both** lists in the brands section. The second list is a copy that keeps the scrolling loop seamless.

## Photo credits and licences

All photos are free stock photos from Pexels and Unsplash, saved locally. They show typical rooftop solar work. They are **not** Govind Solar projects, customers or staff, and the site says so under the gallery.

| Files in `assets/img/` | What it shows | Source | Photographer |
|---|---|---|---|
| `hero-*` | Rooftop panels in warm light | [Pexels 18306344](https://www.pexels.com/photo/black-solar-panels-18306344/) | Michael Pointner |
| `svc-residential-*` | Technician fixing a panel clamp | [Pexels 8853503](https://www.pexels.com/photo/solar-technician-installing-solar-panel-8853503/) | Cristian Rojas |
| `svc-commercial-*` | Large rooftop array from above | [Pexels 8783541](https://www.pexels.com/photo/an-aerial-shot-of-solar-panels-on-a-rooftop-8783541/) | RDNE Stock project |
| `svc-industrial-*` | Crew on a large factory roof | [Pexels 6961215](https://www.pexels.com/photo/6961215/) | Named on the source page |
| `why-main-*` | Panels in evening light | [Pexels 11455626](https://www.pexels.com/photo/close-up-of-solar-panels-11455626/) | Named on the source page |
| `why-detail-*` | Close-up of solar cells | [Pexels 9799702](https://www.pexels.com/photo/close-up-of-a-solar-panel-9799702/) | Kindel Media |
| `g-install-clamp-*` | Fixing a module clamp to the rail | [Pexels 8853500](https://www.pexels.com/photo/person-s-hand-on-solar-panel-8853500/) | Cristian Rojas |
| `g-install-drill-*` | Securing panels to the frame | [Unsplash rNn_TU8dvoY](https://unsplash.com/photos/a-person-working-on-a-solar-panel-rNn_TU8dvoY) | Markus Spiske |
| `g-care-crew-*` | Crew cleaning panels on a metal roof | [Pexels 11644973](https://www.pexels.com/photo/workers-installing-solar-on-the-roof-11644973/) | Named on the source page |
| `g-array-blue-*` | Elevated array over a metal roof | [Pexels 35454189](https://www.pexels.com/photo/35454189/) | Named on the source page |
| `g-array-circle-*` | Rooftop array seen from above | [Pexels 35425754](https://www.pexels.com/photo/aerial-view-of-solar-panel-grid-on-rooftop-35425754/) | Named on the source page |
| `g-array-rows-*` | Rows of panels | [Pexels 14673396](https://www.pexels.com/photo/solar-panels-on-the-roof-14673396/) | Jamshaid Anwar |
| `g-care-helmet-*` | Safety helmet on a panel | [Unsplash 2ASQyjafflo](https://unsplash.com/photos/a-white-hard-hat-sitting-on-top-of-a-solar-panel-2ASQyjafflo) | Evgeniy Alyoshin |
| `g-care-cleaning-*` | Cleaning dust off panels | [Pexels 14673364](https://www.pexels.com/photo/14673364/) | Jamshaid Anwar |
| `g-care-wiring-*` | Wiring inside an inverter | [Pexels 38171183](https://www.pexels.com/photo/detailed-close-up-of-solar-inverter-internals-38171183/) | Elite Power Group |
| `cta-*` | Panels in evening light | [Pexels 11456463](https://www.pexels.com/photo/close-up-of-solar-panels-11456463/) | Named on the source page |

- **Pexels licence** ([pexels.com/license](https://www.pexels.com/license/)): free for commercial use, no credit required. Do not sell the photos unchanged, and do not suggest that the people or brands in them endorse you.
- **Unsplash licence** ([unsplash.com/license](https://unsplash.com/license)): free for commercial use, no credit required. Both Unsplash photos are from the free library, not Unsplash+.
- Some photos show people at work. Keep them as representative photos only. Never caption them as your customers, your team or your installations.

## Before you go live

- [ ] Check that each brand in "Brands & Technology We Work With" is one you really supply or install. Remove any that are not.
- [ ] Once the site's final address is known, add a sharing image (`og:image`) and the page address (`og:url` and a canonical link) to the `<head>` of `index.html`.
- [ ] Add genuine reviews, credentials, figures and your own project photos through `js/site-content.js` as they become available.
- [ ] Phone and email used across the site: **+91 85049 85111** and **govindsolar20@gmail.com**. If either changes, update every mention in `index.html`, and the WhatsApp number in `js/main.js` too.
- [ ] Check that the map under "Let's talk solar" shows your Google Maps listing. The location links open `https://maps.app.goo.gl/KR2CWAtcET5VJz6t7`, and the map itself is found by the listing's name and address. Both are in `index.html`; update them if the listing changes.
