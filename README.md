# Little Nest — Baby Care Website

A lightweight, dependency-free static website for a baby care brand. Built with plain HTML, CSS,
and vanilla JavaScript — no build step, no framework, no server-side runtime required.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Full homepage: hero, care categories, products, guides, story, testimonials, newsletter |
| About | `about.html` | Brief brand introduction |
| Developers | `developers.html` | Developer documentation: tech stack, structure, how to run |
| Contact | `contact.html` | Contact form and details |

## Run locally

```bash
./serve.sh          # default port 8000
./serve.sh 3000     # choose your own port
```

Or run directly:

```bash
python3 -m http.server 8000 --bind 0.0.0.0
```

Then open <http://localhost:8000> in your browser.

## Tech stack

- **Markup:** Semantic HTML5
- **Styling:** Hand-written CSS (custom properties) — `css/styles.css` + `css/pages.css`
- **Scripting:** Vanilla JavaScript — `js/main.js`
- **Fonts:** Fraunces (display) + Nunito Sans (body)
- **Server:** Python `http.server` (static)
- **Dependencies:** None

## Project structure

```
Babycare/
├── index.html              # Home page
├── about.html              # About (minimal)
├── developers.html         # Developer documentation
├── contact.html            # Contact (minimal)
├── css/
│   ├── styles.css          # Main design system & components
│   └── pages.css           # Page-specific styles
├── js/
│   └── main.js             # All interactivity
├── assets/                 # Images & favicon
├── serve.sh               # Local server launcher
└── README.md
```

## Features

- Responsive layout (desktop, tablet, mobile)
- Scroll-reveal animations via IntersectionObserver
- Client-side cart counter with toast notifications
- Mobile navigation toggle
- Email-validated newsletter & contact forms
- Accessible markup, skip link, and reduced-motion support
- **Power Shop** section with towel, relief medicine (with symptoms), and shampoo — priced in INR (₹)
