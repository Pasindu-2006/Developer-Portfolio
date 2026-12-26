# Pasindu Manodya — Developer Portfolio

![Pasindu Manodya Portfolio](./public/images/portfolio-thumbnail.png)

A premium, dual-theme (dark & light), single-page developer portfolio for **Pasindu Manodya** — Software Engineering, Aspiring DevOps Engineer, and Frontend Developer based in Sri Lanka.

Built with **React + JavaScript (JSX)**, **Tailwind CSS**, and **Motion (motion.dev)**. All content is data-driven from centralized files, so personalizing the site never requires touching components.

---

## ✨ Features

- **Animated hero** — centered minimal introduction with blue-gradient typography, ambient gradient orbs + grid background, primary project/contact CTAs, and single-row Core Stack bar
- **About section** — portrait card on the left with CV download, bio paragraphs, technical interests, and an education timeline (SLIIT, ESOFT) on the right
- **Categorized skills** — 5 modern cards (DevOps & Cloud, Programming, Frontend, Tools, Database & Security) with no fake proficiency percentages
- **Tools Continuous Slideshow** — right-to-left infinite marquee featuring official Docker and AWS cloud icons, and pause-on-hover micro-interaction
- **Filterable project showcase** — category filter pills (All / React / Full Stack / DevOps) with live count badges, sorting (Featured first, Title A–Z, Title Z–A), Motion layout animations, data-driven cards, tech badges, and a graceful empty state
- **Functional contact form** — delivers client messages by email with real-time field validation, loading spinner, instant success feedback, and email-client fallback
- **Clean footer** — 4-column footer with brand, navigation, focus areas, direct email, CV download, theme switcher, and back-to-top button
- **Responsive navigation** — glass navbar with scroll-spy underline, mobile slide-down menu, scroll cue, skip-to-content link
- **Accessibility** — semantic HTML, ARIA labels, focus-visible styles, `prefers-reduced-motion` support, descriptive alt text, lazy-loaded project images
- **SEO-ready** — descriptive title/meta description, Open Graph + Twitter cards, theme color

---

## 🛠 Technologies Used

| Technology | Purpose |
|---|---|
| React 19 (JSX) | UI components |
| Tailwind CSS v4 | Utility-first styling |
| Motion (`motion/react`) | Entrance, scroll-reveal, filter & hover animations |
| Google Material Symbols Rounded | UI icons |
| Inline SVG | Brand icons (GitHub, LinkedIn, TikTok) |
| Space Grotesk + Inter | Typography (Google Fonts) |
| Vite | Dev server & production build |

---

## 📁 Project Folder Structure

Files marked 🔒 are **not** in this repository.

```
portfolio/
├── assets/
│   └── portfolio-thumbnail.png  # README thumbnail
├── public/
│   ├── Pasindu-Manodya-CV.pdf   # 🔒 CV downloaded by "Download CV" buttons
│   ├── cv.html                  # 🔒 Print-ready web view of the CV
│   └── images/
│       ├── profile.jpg          # 🔒 Profile picture
│       ├── project-cicd.jpg
│       ├── project-agency.jpg
│       └── project-housefix.jpg
├── src/
│   ├── assets/                  # (reserved for bundled assets)
│   ├── components/
│   │   ├── Navbar.jsx           # Floating pill glass nav + mobile menu
│   │   ├── Hero.jsx             # Hero introduction + Core Stack bar
│   │   ├── About.jsx            # Portrait card + bio + education cards
│   │   ├── Skills.jsx           # Categorized skill cards
│   │   ├── Tools.jsx            # Tools showcase + commit-to-cloud workflow
│   │   ├── Projects.jsx         # Category filters + sorting showcase
│   │   ├── ProjectCard.jsx      # Single project card
│   │   ├── ProjectModal.jsx     # Project overview modal
│   │   ├── Contact.jsx          # Validated contact form
│   │   ├── Footer.jsx           # Footer + theme switcher
│   │   ├── SectionTitle.jsx     # Reusable section heading
│   │   ├── Reveal.jsx           # Scroll-reveal animation wrapper
│   │   └── SocialIcons.jsx      # GitHub / LinkedIn / TikTok / Mail SVGs
│   ├── data/
│   │   ├── content.js           # 🔒 All site content
│   │   ├── images.js            # 🔒 Image path references
│   │   └── assets.js            # 🔒 Icon names & static asset config
│   ├── hooks/
│   │   ├── useActiveSection.js  # Scroll-spy hook for the navbar
│   │   └── useTheme.js          # Theme state + persistence
│   ├── App.tsx                  # App entry
│   ├── index.css                # Tailwind theme + global styles
│   ├── js-modules.d.ts          # Type declarations for .js/.jsx modules
│   └── main.tsx                 # React root
├── index.html                   # SEO meta, fonts, title
└── README.md
```

---

## 🔒 Required Private Files

These files hold personal information, so `.gitignore` excludes them. **Create them before running the project.**

| File | Contents |
|---|---|
| `src/data/content.js` | Personal info, contact details, skills, projects, socials |
| `src/data/images.js` | Image path references |
| `src/data/assets.js` | Icon names and static asset config |
| `public/images/profile.jpg` | Profile picture |
| `public/cv.html` | Web view of the CV |
| `public/Your-Name-CV.pdf` | Downloadable CV |

The examples for `content.js` and `images.js` are in the Customization Guide below. `content.js` must also export `about`, `skillCategories`, and `education` in the shape the components expect. `assets.js` must export the icon names and asset settings that the components import.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ and npm

### Installation

```bash
npm install
```

### Development

Create the private files first, then run:

```bash
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`).

### Production Build

```bash
npm run build
```

The optimized site is generated in `dist/`. Preview it locally with:

```bash
npm run preview
```

### Deployment

The `dist/` folder is fully static. Build it on a machine that has the private files, then upload its contents to any static host (Vercel, Netlify, GitHub Pages, etc.). A host that builds directly from this repository will fail, because the private files are missing.

---

## ✏️ Customization Guide

### 1. Personal information

`src/data/content.js`:

```js
export const personal = {
  name: "Your Name",
  firstName: "Your",
  roles: ["Software Engineer", "Aspiring DevOps Engineer", "Frontend Developer"],
  location: "Your Country",
  email: "you@example.com",
  cvUrl: "/Your-Name-CV.pdf",
  cvPreviewUrl: "/cv.html",
  // ...
};
```

### 2. Projects

Add objects to the `projects` array in `src/data/content.js`. The showcase, filters, and animations update automatically:

```js
export const projects = [
  {
    id: "my-new-project",            // unique id
    name: "My New Project",
    category: "fullstack",           // "react" | "fullstack" | "devops"
    description: "Short professional description.",
    technologies: ["React", "Node.js", "MySQL"],
    image: "mynew",                  // key in src/data/images.js
    githubUrl: "https://github.com/YOUR_GITHUB_USERNAME/my-new-project",
    liveUrl: null,                   // demo URL, or null
    featured: false,                 // optional "Featured" badge
  },
];
```

Add images to `public/images/` and register them in `src/data/images.js`:

```js
export const images = {
  profile: "/images/profile.jpg",
  projects: {
    cicd: "/images/project-cicd.jpg",
    agency: "/images/project-agency.jpg",
    housefix: "/images/project-housefix.jpg",
    mynew: "/images/project-mynew.jpg",
  },
};
```

### 3. Social media links

`src/data/content.js`:

```js
export const socials = [
  { id: "github",   label: "GitHub",   url: "https://github.com/YOUR_GITHUB_USERNAME",            icon: "github" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME", icon: "linkedin" },
  { id: "tiktok",   label: "TikTok",   url: "https://www.tiktok.com/@YOUR_TIKTOK_USERNAME",       icon: "tiktok" },
  { id: "email",    label: "Email",    url: "mailto:you@example.com",                             icon: "mail" },
];
```

### 4. Skills, education, and about text

Edit `skillCategories`, `education`, and `about` in `src/data/content.js`.

### 5. CV

Place the PDF at `public/Your-Name-CV.pdf` and the web version at `public/cv.html`. You can re-export the PDF with Print → Save as PDF. The `cvUrl` and `cvPreviewUrl` fields control the links.

### 6. Theme

The toggle in the navbar switches between light and dark. The choice is saved in `localStorage`, and the system preference is respected on first visit. Theme colors are CSS variables in `src/index.css` (`:root` = dark, `html.light` = light). Components use semantic tokens (`bg-surface`, `text-ink`, `text-muted`, `border-line`).

---

## 📬 Contact Form Backend Integration

The form uses the **FormSubmit AJAX API**:

- The client submits Name, Email, Subject, and Message.
- The form sends an asynchronous JSON POST to `https://formsubmit.co/ajax/you@example.com` (use your own email).
- The client receives an instant confirmation, and the message arrives in your inbox.
- On connection problems, the form offers a direct email draft link.

*First-time use:* after the first submission, FormSubmit emails you a verification link. Click **"Activate Form"** once.

### Option A — EmailJS (no server needed)

1. Create a free account at [emailjs.com](https://www.emailjs.com) with an Email Service and Template.
2. Install the SDK:

```bash
npm install @emailjs/browser
```

3. In `src/components/Contact.jsx`, send the form inside `handleSubmit`:

```js
import emailjs from "@emailjs/browser";

const handleSubmit = (e) => {
  e.preventDefault();
  const errs = validate(form);
  if (Object.keys(errs).length > 0) {
    setErrors(errs);
    return;
  }
  setStatus("sending");
  emailjs
    .send(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      { from_name: form.name, from_email: form.email, subject: form.subject, message: form.message },
      "YOUR_PUBLIC_KEY"
    )
    .then(() => setStatus("sent"))
    .catch(() => setStatus("error"));
};
```

### Option B — Formspree (endpoint only)

1. Create a form at [formspree.io](https://formspree.io) and copy the endpoint URL.
2. POST the form data with `fetch`:

```js
const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: JSON.stringify(form),
});
if (res.ok) setStatus("sent");
else setStatus("error");
```

### Option C — Your own API

POST to your backend (an Express service or serverless function) and update `status` based on the response. Keep the existing validation.

---

## ♿ Accessibility & Performance Notes

- Animations check `useReducedMotion()` and CSS `prefers-reduced-motion`.
- Project images use `loading="lazy"`; animations use GPU-friendly transforms and opacity.
- Semantic landmarks, labelled form fields with error descriptions, and a skip-to-content link are included.

---

## 📄 License

Personal portfolio project. Feel free to use it as a template — just replace the content in `src/data/content.js` with your own information.