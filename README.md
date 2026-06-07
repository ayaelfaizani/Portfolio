# EL FAIZANI AYA — Personal Portfolio

A premium, bilingual (English / French) portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — no frameworks.

## Quick Start

1. Open `index.html` in your browser, or serve the folder locally:

```bash
# Python
python -m http.server 8080

# Node.js (npx)
npx serve .
```

2. Visit `http://localhost:8080`

## Folder Structure

```
portfolio/
├── index.html          # Main page
├── css/
│   └── style.css       # All styles & animations
├── js/
│   └── script.js       # Translations, content & interactions
├── assets/
│   ├── images/
│   │   ├── profile.jpg           # Your professional photo
│   │   ├── projects/             # Project thumbnails
│   │   └── gallery/              # Gallery images
│   ├── icons/
│   │   └── favicon.svg
│   └── documents/                # PDF diplomas & certificates
└── README.md
```

## Editing Content

### Translations (UI labels)

Open `js/script.js` and edit the `translations` object:

```javascript
const translations = {
  en: { navAbout: 'About', ... },
  fr: { navAbout: 'À propos', ... }
};
```

### CV Content (data)

Edit the `content` object in the same file:

- `aboutGoals`, `aboutTimeline`, `interests`
- `education`, `skills`, `experience`
- `projects`, `certifications`

### Profile Photo

Replace `assets/images/profile.svg` with your professional photo (update `index.html` to use `.jpg` if preferred; recommended: 400×500px, portrait).

### Project Images

Add images to `assets/images/projects/` and update paths in `content.projects`.

### Gallery (Creative Showcase)

1. Add images and videos to `assets/images/photos/`
2. Name files using these tags in the filename:
   - `ws` — Web Design (e.g. `ws 1.png`, `ws5.png`)
   - `sm` — Social Media (e.g. `sm 3.png`, `sm 6.mp4`)
   - `gd` — Graphic Design (e.g. `gd 1.png`)
   - `sm-gd` — Social Media & Graphic Design (shown in both filters)
3. Regenerate the file list (updates `gallery-files.js` and `manifest.json`):

```bash
node assets/images/photos/list-files.cjs
```

The gallery loads from `gallery-files.js` so it works when opening `index.html` directly in the browser.

### Certifications (PDF downloads)

Place PDF files in `assets/documents/` and update `content.certifications` file paths.

## Color Palette

| Color     | Hex       | Usage              |
|-----------|-----------|--------------------|
| Dark      | `#0D1821` | Background         |
| Mid       | `#344966` | Cards, surfaces    |
| Light     | `#B4CDED` | Accents, text      |
| Cream     | `#F0F4EF` | Primary text       |
| Accent    | `#BFCC94` | Highlights, CTAs   |

## Features

- Bilingual EN/FR with language switcher (saved in localStorage)
- Animated intro loader
- Custom cursor (desktop)
- Scroll progress indicator
- Particle background
- Typing effect in hero
- Scroll reveal animations
- Skills dashboard with progress bars & circular indicators
- Masonry gallery with category filters & lightbox
- Minimal contact section (email & phone)
- Magnetic buttons & card tilt effects
- Parallax floating shapes
- Fully responsive (desktop, tablet, mobile)
- SEO-friendly semantic HTML
- Reduced motion support

## Browser Support

Modern browsers: Chrome, Firefox, Safari, Edge (latest versions).

## License

Personal portfolio — © EL FAIZANI AYA. All rights reserved.
