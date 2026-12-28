# Zheer Araz — Personal Portfolio

**Codveda Technologies · Web Development · Level 1, Task 2**  
Create a Portfolio Webpage · [Zhir Araz Kamal](https://github.com/Zhir-Error)

A single-page introduction to my work as a full-stack developer in Sulaymaniyah. The page opens with an illustrated view of the city and a Sorani caption. Four expandable project notes explain decisions behind the work, from preserving task deadlines to linking a poster with its enquiry.

[Download the project](https://github.com/Zhir-Error/Portfolio-Webpage/archive/refs/heads/main.zip) · [Task objectives](#task-objectives) · [Design choices](#design-choices) · [Review the page](#review-the-page)

![Desktop portfolio showing the introduction, Sulaymaniyah skyline and work index](docs/preview.jpg)

## Run locally

1. Download and extract the ZIP, keeping the folder structure intact.
2. Open `index.html` in a modern browser. No installation or build step is required.

The fonts, artwork, styles and navigation script are local. External repository links require internet access.

## Task objectives

| Objective | Implementation | Source |
| --- | --- | --- |
| Build a single-page layout with HTML and CSS | Work, About, Skills and Contact use section links within one document. CSS Grid places the introduction beside the illustration. | [Page structure](index.html) · [Styles](assets/css/styles.css) |
| Introduce the developer | The opening identifies my role and location. About covers my IT degree and experience with right-to-left interfaces. | [Introduction and About](index.html) |
| Showcase projects and skills | Native HTML `details` and `summary` elements reveal notes on SignalForge, HealthTrust, TaskFlow and Morrow. Skills are grouped by interface, server, data and tools. | [Selected work and skills](index.html) |
| Provide contact information | The footer includes an email link and a link to my GitHub profile. | [Contact section](index.html) |
| Apply custom fonts, colors and animations | Four local typefaces, a blue-and-ivory palette, animated project notes and a folding mobile menu give the page its visual identity. | [CSS](assets/css/styles.css) · [Font files and licenses](assets/fonts) |

## Design choices

### Typography and color

| Typeface | Role |
| --- | --- |
| Bodoni Moda | Name, headings and project titles |
| Instrument Sans | Body copy, navigation and controls |
| IBM Plex Mono | Project numbers, captions and technical labels |
| Vazirmatn | Kurdish Sorani text, including سلێمانی |

Cobalt blue `#163e9b` ties the headings to the skyline illustration. Dark ink `#1c2843` carries the body text on ivory `#fbfaf4`. Vermilion `#bd361a` marks focus and interaction states.

### Mobile navigation

At 680px and below, the introduction stacks vertically. In browsers with popover support, **Menu** opens a folding postcard with a Sorani stamp and four section links.

[The navigation script](assets/navigation.js) marks the selected destination, closes the postcard and moves keyboard focus to the chosen section. Standard links remain available without JavaScript. The stylesheet respects the device’s reduced-motion preference.

<details>
<summary>View the mobile menu</summary>

<img src="docs/menu.jpg" width="320" alt="Mobile postcard menu with Work, About, Skills and Contact links">

</details>

## Review the page

1. **Desktop.** Select **Browse my work**. Open TaskFlow with Enter and check that its project note appears without a page reload.
2. **Mobile.** At 375px, open **Menu**, select **Skills** and confirm the menu closes. Reopen it and press Escape to dismiss it.
3. **Contact.** Select **Contact** and check the email and GitHub destinations. Return to the top using the footer link.
4. **Accessibility.** Navigate with Tab, then enable reduced motion and reload. The content should remain available without the entrance or folding animations.

## Credits

The rooftop scene is an AI-generated interpretation of Sulaymaniyah. The typefaces come from [Google Fonts](https://github.com/google/fonts/tree/main/ofl). Each family’s SIL Open Font License is included alongside its files.

---

[← Level 1, Task 1 · Morrow Print Studio](https://github.com/Zhir-Error/Simple-Static-Website)
