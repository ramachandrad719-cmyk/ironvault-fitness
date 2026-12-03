# IRONVAULT FITNESS — Commercial Gym Landing Page

A dark-luxury gym and fitness landing page built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** — ready to run locally or deploy as a static website on **Netlify**.

![IRONVAULT FITNESS Preview](https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=85)

---

## Tech Stack

- **HTML5**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), skip navigation, ARIA attributes, and SEO/social metadata.
- **CSS3**: Custom properties (`css/style.css`), responsive CSS Grid & Flexbox layouts, focus-visible rings, and `prefers-reduced-motion` support.
- **Vanilla JavaScript**: Modular ES6+ script (`js/script.js`) with zero external JS frameworks or build tools.
- **Google Fonts**: `Barlow Condensed` (headings) and `Inter` (body copy).
- **Font Awesome 6**: UI and social media icons loaded via CDN with SRI integrity hash.

---

## Features & Sections

- **Sticky Responsive Navbar**: Brand emblem, active section scroll-spy, smooth anchor navigation, "Join Now" CTA, and an accessible mobile slide-out drawer (`Escape` key, outside-click close, `aria-hidden` sync).
- **Hero Banner**: Full-bleed gym photography with directional dark scrim, *"BUILD YOUR STRENGTH. OWN YOUR POWER."* headline, dual CTAs, and illustrative demo metrics (`500+`, `15+`, `10+`).
- **About Us**: Two-column layout with dark training photography, *"BUILT DIFFERENT. TRAIN DIFFERENT."* copy, three feature highlights (**Expert Coaching**, **Premium Equipment**, **Results-Driven Training**), and **Explore Membership** CTA.
- **Training Programs**: Five structured program cards (**Strength Training**, **Weight Loss & Shred**, **Bodybuilding**, **Cardio & HIIT**, **Personal Training**) with duration and intensity badges.
- **Master Trainers**: Four trainer cards with portrait-cropped imagery, credentials, and configurable social links.
- **Membership Plans**: Three pricing tiers (**Basic**, **Premium [Featured]**, **Elite**) with an interactive reservation modal (`#membership-modal`) featuring focus trapping and inline validation.
- **Facility Gallery**: Filterable 6-card gallery (**All Spaces**, **Equipment**, **Interiors**, **Training**).
- **Testimonials Carousel**: Auto-advancing slider with pause-on-hover, touch swipe support, navigation buttons, and dot pagination.
- **Contact & WhatsApp Concierge**: Indian demo address/phone placeholders, opening hours, dark-integrated WhatsApp button (`#whatsapp-cta`), and validated contact form (`#contact-form`).
- **Footer**: Four-column layout with quick links, deep links to program cards, demo contact details, configurable social icons, and a dynamically updated JavaScript copyright year.

---

## Project Structure

```text
IRONVAULT FITNESS/
├── index.html           # Entry point (HTML5 document)
├── css/
│   └── style.css        # Stylesheet (tokens, layout, responsive rules)
├── js/
│   └── script.js        # Interactive logic & central configuration
├── assets/
│   ├── images/          # Optional local image assets directory
│   └── icons/           # Optional local icon assets directory
└── README.md            # Project documentation & deployment guide
```

---

## Pre-Production Configuration Placeholders

Before going live with a real business, update the following placeholder values:

1. **WhatsApp & Social Media URLs** in `js/script.js` (`SITE_CONFIG`) and fallback attributes in `index.html`:
   - `SITE_CONFIG.whatsapp.phone` (currently `'919876543210'`)
   - `SITE_CONFIG.whatsapp.message`
   - `SITE_CONFIG.socials` (`instagram`, `facebook`, `youtube`, `x`, `linkedin`)
2. **Canonical & Open Graph URLs** in `index.html` (`<head>`):
   - Replace `https://ironvaultfitness.example/` in `<link rel="canonical">` and `<meta property="og:url">` with your production domain.
3. **Demo Contact & Metrics Copy** in `index.html`:
   - Replace the demo Mumbai address, `+91 98765 43210`, `.example` email addresses, and illustrative hero statistics with verified business details.
4. **Contact & Membership Forms (Backend Required for Live Submissions)**:
   - `#contact-form` and `#membership-modal-form` currently perform **client-side validation only** and display a local confirmation message without transmitting data to a server.
   - To collect real submissions on a static Netlify site, integrate a form service such as **Netlify Forms** (add `netlify` / `data-netlify="true"` and `name` attributes to each form), **Formspree**, **Web3Forms**, or a custom backend endpoint.

---

## Running Locally

Because this is a pure static site with no build step:

1. Open `index.html` directly in a browser, **or**
2. Serve locally over HTTP:
   ```bash
   python -m http.server 3000
   ```
   Then open `http://localhost:3000`.

---

## Deploying to Netlify (Static Site)

No build command or framework configuration is required (`Publish directory: .`).

### Option 1: Netlify Drag & Drop (Fastest)
1. Log in to [Netlify](https://app.netlify.com/).
2. Go to **Sites** → **Add new site** → **Deploy manually**.
3. Drag and drop the `IRONVAULT FITNESS` project folder (containing `index.html`, `css/`, `js/`).
4. Netlify immediately serves `index.html` at your generated `*.netlify.app` URL.

### Option 2: Git-Connected Continuous Deployment
1. Push the project folder to a GitHub, GitLab, or Bitbucket repository.
2. In Netlify, choose **Add new site** → **Import an existing project**.
3. Leave **Build command** empty and set **Publish directory** to `.` (root).
4. Click **Deploy site**.

### Option 3: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify deploy --dir="." --prod
```
