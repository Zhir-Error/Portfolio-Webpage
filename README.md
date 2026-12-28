# Task 2 — Create a Portfolio Webpage

**Codveda Technologies · Web Development · Level 1, Task 2**  
Intern: Zhir Araz Kamal

## Quick walkthrough

Use the navigation to jump to Projects. SignalForge opens on GitHub. HealthTrust is private, so the card explains its purpose without sending visitors to a restricted page.

![Portfolio introduction](docs/preview.jpg)


## Project overview

This project is a personal portfolio webpage created for **Level 1 (Basic), Task 2**.

**Task description:** Design a personal portfolio page to showcase projects or skills.

**Requirements:**
- Use HTML and CSS to create a single-page layout.
- Add sections for an introduction, projects, and contact information.
- Style the page with custom fonts, colors, and animations.

The portfolio presents **Zheer Araz**, a full-stack web developer and IT student based in Sulaymaniyah, Kurdistan Region, Iraq. It introduces the developer, summarizes technical skills, highlights selected projects, and provides contact links.

## 1. Technologies used

| Technology / resource | Purpose |
|---|---|
| HTML5 | Page structure and semantic content |
| CSS3 | Layout, colors, typography, responsive design, and animations |
| Google Fonts | Space Grotesk, DM Sans, and DM Mono |
| SVG | Custom website favicon |
| GitHub | Source-code hosting and project links |
| GitHub Pages (optional) | Static website hosting |

**No JavaScript, framework, package manager, database, or backend is required.** The site is a static HTML and CSS project.

## 2. Website sections

### Introduction
- Developer name and professional title.
- Short introduction and location.
- Links to the projects and contact sections.
- Decorative CSS illustration.

### About
- Short professional background.
- IT education context.
- Development approach and interests.

### Skills and technologies
Skills are grouped into four areas:
- **Frontend:** HTML5, CSS3, JavaScript, React, Tailwind CSS, and Bootstrap.
- **Backend:** PHP, Laravel, Java, REST APIs, MVC, and CRUD.
- **Data and systems:** MySQL, PostgreSQL, SQL, sessions, and role-based access.
- **Development practices:** responsive design, security basics, debugging, testing, and multilingual / RTL interfaces.

### Projects
The portfolio highlights two project repositories:

1. **SignalForge** — a developing project exploring event ingestion, incident correlation, and evidence workflows.  
   Repository: https://github.com/Zhir-Error/SignalForge

2. **HealthTrust** — a healthcare technology project concept exploring medical-record workflows, secure record handling, and predictive analytics.  
   The source is private. The portfolio describes the project without linking to a restricted page.

Project descriptions are intentionally presented as work in progress or concepts. Refer to each repository for its current implementation status.

### Contact
- Email: zheererror@gmail.com
- GitHub: https://github.com/Zhir-Error

The email address opens the visitor's default email application. There is no server-side contact form.

## 3. Design and features

- A custom editorial visual identity with warm paper, charcoal, olive, and burnt-orange colors.
- Custom typography using Space Grotesk, DM Sans, and DM Mono.
- Responsive layouts for desktop, tablet, and mobile screens.
- CSS-only geometric artwork and project preview illustrations.
- Subtle entrance, orbital, hover, and navigation animations.
- Navigation links that move to the relevant page sections.
- Semantic HTML landmarks and a logical heading hierarchy.
- Descriptive text for links, a skip-to-content link, and visible keyboard focus styles.
- Reduced-motion support for visitors who request less animation.
- Custom ZA favicon.

## 4. Project folder structure

```text
Portfolio-Webpage/
│
├── index.html                 # Main single-page portfolio
├── README.md                  # Project documentation and setup guide
│
└── assets/
    ├── css/
    │   └── styles.css         # Website styles, layout, and animations
    │
    └── images/
        └── favicon.svg        # Custom browser tab icon
```

## 5. Setup and run the project

### Requirements

You need:
- A computer with a modern web browser (Chrome, Edge, Firefox, or Safari).
- Git to clone the repository, if you are downloading it through Git.
- Visual Studio Code is recommended but optional.

**You do not need to install Node.js, npm, PHP, Composer, a database, or a development server.**

### Method A — Download using Windows CMD

1. Open **Command Prompt (CMD)**.
2. Move to the directory where you want to store your projects. For example:

   ```cmd
   cd /d D:\Projects
   ```

   If the folder does not exist, create it first:

   ```cmd
   mkdir D:\Projects
   cd /d D:\Projects
   ```

3. Clone the GitHub repository:

   ```cmd
   git clone https://github.com/Zhir-Error/Portfolio-Webpage.git
   ```

4. Enter the project directory:

   ```cmd
   cd Portfolio-Webpage
   ```

5. Open the project in Visual Studio Code (if installed):

   ```cmd
   code .
   ```

6. Open `index.html` in your browser. You can double-click the file in File Explorer, or run:

   ```cmd
   start index.html
   ```

The portfolio should now open locally.

### Method B — Download from GitHub without Git

1. Open https://github.com/Zhir-Error/Portfolio-Webpage.
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the ZIP file to a folder on your computer.
5. Open the extracted folder.
6. Double-click `index.html` to view the website.

### Method C — Run through Visual Studio Code Live Server (optional)

Live Server is optional. It provides a local URL and automatically refreshes the page when you save changes.

1. Open the `Portfolio-Webpage` folder in Visual Studio Code.
2. Open the **Extensions** panel.
3. Search for **Live Server** and install it.
4. Open `index.html`.
5. Right-click inside the editor and select **Open with Live Server**.
6. Your browser will open the local website.

## 6. How to customize the portfolio

### Change personal information

Open `index.html` and update the relevant text:
- Introduction and professional title.
- About section and education details.
- Skills and technologies.
- Project names, descriptions, and repository URLs.
- Email address and GitHub profile.

When changing a project link, update both its displayed project information and its destination URL.

### Change colors and fonts

Open `assets/css/styles.css`. The main colors and font families are defined near the top in the `:root` section as CSS variables. Update those values to change the visual theme consistently.

The current Google Fonts are loaded from Google Fonts in the HTML document. An internet connection is required to retrieve those fonts; fallback fonts are provided by the CSS font stacks.

### Change layout and animations

The same stylesheet contains the responsive breakpoints, component styles, hover effects, and CSS keyframes. Review the relevant section before changing a rule so the desktop and mobile layouts remain consistent.

## 7. Publish the website with GitHub Pages

GitHub Pages can host this static portfolio without a separate backend.

1. Open the repository: https://github.com/Zhir-Error/Portfolio-Webpage.
2. Select **Settings**.
3. In the left sidebar, select **Pages**.
4. Under **Build and deployment**, set the source to **Deploy from a branch**.
5. Select the `main` branch.
6. Select the `/(root)` folder.
7. Click **Save**.
8. Wait for GitHub Pages to finish deploying. Refresh the Pages settings to find the published URL.
9. Open the published URL and check the website.
10. Add the live URL to the repository's **About → Website** field.

No build command or output directory is needed. GitHub Pages serves the root-level `index.html` file directly.

## 8. Testing and verification checklist

Before submitting or publishing the project, check the following:

- [ ] The homepage opens without a missing-file error.
- [ ] All navigation links move to the correct sections.
- [ ] Introduction, About, Skills, Projects, and Contact sections are visible.
- [ ] SignalForge opens on GitHub and HealthTrust is marked private.
- [ ] The email link opens the default email application.
- [ ] The favicon appears in the browser tab.
- [ ] The layout works on desktop, tablet, and mobile screen widths.
- [ ] Text remains readable and content does not overflow horizontally.
- [ ] Hover and entrance animations work as expected.
- [ ] Keyboard users can see focus indicators and use the skip link.
- [ ] Reduced-motion preferences are respected.
- [ ] Google Fonts load when an internet connection is available.

## 9. Known limitations and scope

- This is a **static, single-page portfolio** built with HTML and CSS.
- There is no JavaScript functionality, backend, database, login system, or content management system.
- The contact section uses a `mailto:` link; it does not submit or store messages on a server.
- Google Fonts are external resources and require internet access to load.
- Project descriptions reflect work in progress or concepts and should not be read as a claim that every planned feature is complete.
- The source files include responsive and accessibility-conscious design features, but final appearance and accessibility should still be checked in real browsers and on actual devices.

## 10. Author

**Zhir Araz Kamal**  
Full-Stack Web Developer  
Sulaymaniyah, Kurdistan Region, Iraq

- **Email:** zheererror@gmail.com
- **GitHub:** https://github.com/Zhir-Error

---

**Task:** Codveda Internship — Level 1 (Basic), Task 2 — Create a Portfolio Webpage