# Zheer Araz — Personal Portfolio

A responsive, single-page personal portfolio built with semantic HTML5 and CSS3. The site introduces Zheer Araz, summarizes technical skills, highlights selected projects, and provides direct contact links.

## Live preview

This repository is configured as a static website. To publish it with GitHub Pages:

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/(root)`.
4. Save and wait for the deployment to complete.
5. Add the published URL to the repository's About section.

## Run locally

No Node.js, package manager, build step, or backend is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Zhir-Error/Portfolio-Webpage.git
   ```

2. Open the project folder:

   ```bash
   cd Portfolio-Webpage
   ```

3. Open `index.html` directly in a browser, or open the folder in Visual Studio Code and use the Live Server extension.

## Project structure

```text
Portfolio-Webpage/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    └── images/
        └── favicon.svg
```

## Included sections

- **Introduction:** role, location, short profile, and calls to action.
- **About:** development approach and education context.
- **Skills:** frontend, backend, data, and engineering practices.
- **Projects:** SignalForge and HealthTrust with repository links.
- **Contact:** email and GitHub profile links.

## Design and implementation

- Custom visual identity using warm paper, charcoal, olive, and burnt-orange colors.
- Space Grotesk, DM Sans, and DM Mono typography loaded from Google Fonts.
- Responsive layouts for desktop, tablet, and mobile screens.
- CSS-only abstract hero illustration and project preview graphics.
- Subtle entrance, orbital, hover, and navigation animations.
- Semantic landmarks, heading hierarchy, descriptive link labels, skip link, keyboard focus styles, and reduced-motion support.
- No JavaScript, frameworks, third-party UI libraries, or build tooling.

## External resources

- Google Fonts: Space Grotesk, DM Sans, and DM Mono.
- GitHub project links: [SignalForge](https://github.com/Zhir-Error/SignalForge) and [HealthTrust](https://github.com/Zhir-Error/HealthTrust).

The Google Fonts stylesheet requires an internet connection. The page layout and local styling are served from this repository.

## Before publishing

- Confirm the email address and project descriptions are current.
- Check every project link.
- Test the page at narrow mobile, tablet, and desktop widths.
- Verify keyboard navigation, visible focus states, and reduced-motion behavior.
- Review the published page and update the repository's About website field.

## Scope

This is a static portfolio exercise. Contact is provided through an email link; there is no server-side contact form, authentication, database, or analytics integration. Project summaries describe work in progress or concepts and should not be interpreted as claims that every planned feature is complete.
