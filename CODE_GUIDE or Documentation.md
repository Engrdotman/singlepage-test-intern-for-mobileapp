# Portfolio code guide

This guide explains the page structure, the CSS layout choices, and each JavaScript interaction. Use it alongside the comments in `style.css` and `script.js` when reviewing the project or preparing to discuss it.

## Project files

- `index.html` contains the page content and semantic structure.
- `css/style.css` contains the blue-gray palette, visual styles, and responsive layouts.
- `script.js` controls the mobile menu, back-to-top button, footer year, and contact form.
- `assets/images/` contains the profile and gallery photographs.

## HTML walkthrough

### Header and navigation

The `<header>` holds the brand and the `<nav>` contains links to page sections. Each link uses a fragment such as `#projects`, which matches a section `id`. The menu button uses `aria-expanded` to tell assistive technology whether the mobile menu is open. The skip link lets keyboard users go straight to the main content.

### Hero

The hero introduces Hazzan and provides links to the projects and contact sections. Its `<aside>` is a compact summary of the three projects. CSS Grid places the introduction and project summary side by side on wide screens, then stacks them on smaller screens.

### About and skills

The About section pairs profile text with the portrait image. The skills section groups related technologies in separate lists. Each group has a heading and a `<ul>`, so the skills remain easy to scan and understandable to screen readers.

### Projects

Each project uses an `<article>` because each card is a self-contained item. The technology or feature list is a `<ul>`. MTA is labeled **In development** because that status was provided in the project brief.

Each card has a link whose `href` is a clear replacement value. Replace `YOUR_EDUSTACKED_LIVE_URL`, `YOUR_MTA_LIVE_URL`, and `YOUR_BQ_GADGET_OUTLET_LIVE_URL` with the corresponding deployed URLs. The links open in a new tab and use `rel="noopener noreferrer"` for safer external navigation.

### Education and gallery

Education is presented as one compact panel. The gallery uses `<figure>`, `<img>`, and `<figcaption>` so each real photograph has a visible caption. The image paths point to files in `assets/images/` and use lazy loading so the browser can defer photos that are below the fold.

### Contact and footer

The contact form uses visible `<label>` elements connected to each input. The email, phone, and GitHub links provide direct contact options. The footer contains the page credit and current year.

## CSS walkthrough

### Palette and base styles

The `:root` custom properties define the requested colors. `#194a7a` is the deepest blue, `#476f95` is the medium blue, `#7593af` is the muted accent, `#a3b7ca` is used for borders, and `#d1dbe4` provides the pale section background. White keeps cards and text clear. Custom properties make a later palette adjustment easier because common colors are defined once.

The reset applies `box-sizing: border-box` and removes default margins and padding. The base rules set the font, page width, and focus outline. `scroll-behavior` makes section links smooth, and the reduced-motion rule turns that movement off when a visitor requests less motion.

### Navigation and hero

Flexbox aligns the header items and navigation links in one row. The hero uses CSS Grid for its two main columns. `clamp()` scales the main heading between readable minimum and maximum sizes. The project snapshot uses nested Grid rows to align its small status icons and text. Main sections fade and rise into view as they enter the viewport; the hero snapshot also lifts on hover and responds to a touch press.

### About and skills

The About section uses a two-column Grid on wide screens. The profile photo has a fixed aspect ratio and `object-fit: cover` so it fills its frame without stretching. The left border on the text column uses the muted palette accent. Skill groups use Grid to align each group label with its wrapping technology tags.

### Project cards and education

The project cards use Flexbox vertically so their summaries expand while the technology list and footer stay aligned. Grid controls how many cards fit in each row. Borders, shadows, and hover transitions provide separation without adding a framework. The education panel uses Flexbox to keep the degree and graduation year together.

### Gallery and contact

Gallery cards use positioned figures and absolutely positioned images with `object-fit: cover`. This fills each card while preserving the photo proportions. A gradient behind each caption keeps white caption text readable over different image colors.

The contact layout uses Grid to place the contact details and form side by side. Labels and fields use Grid for consistent spacing. Inputs keep their own light background against the darker form panel.

### Responsive breakpoints

- Above `900px`, the hero has two columns and the project cards use three columns.
- At `900px` and below, the hero tightens; projects use two columns from `601px` through `900px`.
- At `760px` and below, navigation becomes a toggle menu and the hero, About, skills, and contact layouts stack.
- From `601px` through `760px`, project cards use two columns for medium tablets.
- At `600px` and below, project cards use one column and the gallery uses two columns.
- At `390px` and below, padding and heading sizes adjust for narrow phones.

The breakpoints are layered: each later, narrower media query overrides only the rules that need to change at that screen width. For reduced-motion preferences, the final media query disables smooth scrolling and shortens transitions.

## JavaScript walkthrough

`script.js` loads with `defer` in the page head. The browser finishes parsing the HTML before running the script, so the selectors can find the page controls.

### Mobile navigation

The script selects the menu button and navigation once at startup. When the button is clicked, it reads `aria-expanded`, flips that value, changes the button label, and adds or removes the `is-open` class. CSS uses that class to show or hide the menu. Choosing a navigation link closes the menu. Pressing Escape closes it and returns keyboard focus to the menu button.

### Back-to-top button

The scroll handler shows the button after the page has moved down 500 pixels. It is registered as a passive listener so the browser does not have to wait for the handler before scrolling. Clicking the button scrolls to the top. `matchMedia()` checks for the reduced-motion preference and selects an instant scroll when needed.

### Section reveal

The script observes each direct section inside `<main>` with `IntersectionObserver`. When a section enters the viewport, it gets an `is-visible` class and is unobserved so the reveal happens once. CSS transitions its opacity and vertical position. The script skips this behavior when reduced motion is enabled or the browser lacks `IntersectionObserver`, leaving all content visible.

### Current year

The script writes the current year into the footer. This avoids a manual edit when the calendar year changes.

### Contact form

The form uses `novalidate` so the submit handler can provide its own feedback. `checkValidity()` still checks the HTML `required` fields and email type. The script trims the name and message to catch values made only of spaces. Invalid input calls `reportValidity()` and updates the live status message.

For valid input, the script builds a `mailto:` URL with an encoded subject and message. The page shows an **Open email draft** link. The visitor opens the draft, reviews it, and sends it from their email app. The site itself does not send or store messages.

## Interview talking points

- Explain how semantic elements and fragment links organize a single-page site.
- Explain how Grid handles multi-column layouts while Flexbox aligns items in a row or column.
- Explain how media queries change layout at tablet and phone widths.
- Explain how an event listener connects a click or key press to a page update.
- Explain how `aria-expanded` exposes menu state and why Escape returns focus.
- Explain that browser validation is client-side and that a real backend or form service is needed to deliver messages without the visitor's email app.
