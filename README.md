# REDDIT CLONE

Reddit Clone is a recreation of the Reddit homepage built with only HTML, CSS, and vanilla JavaScript. It displays a feed of posts with voting, saving, and sharing, and includes a dark mode toggle that remembers the user's preference. No frameworks, libraries, or preprocessors are used.

-----

## Features

  - Reddit-style layout with a sticky top bar, left navigation, feed, and right sidebar.
  - Feed of 6 posts, each with:
      - **User name** and community.
      - **Timestamp**.
      - **Content** (text and/or image).
      - **Interaction buttons**: upvote/downvote (with live score), comment, share, and save.
  - Dark mode toggle:
      - Themes are managed with CSS variables.
      - The selected theme is saved in `localStorage` and restored on the next visit.
      - Falls back to the device's light/dark setting on the first visit.
  - Responsive design: sidebars collapse on tablet and mobile screens.
  - Accessible controls: keyboard focus outlines, `role="switch"` on the theme toggle, and `aria-pressed` on vote buttons.

-----

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/brevinsunny/reddit-clone-trackpi
cd reddit-clone-trackpi
```

### 2. No Installation Needed

There are no dependencies, no build step, and no environment variables. The project runs directly in the browser.

-----

## Running the Application

Open `index.html` in any modern browser.

-----

## Approach

1.  **Layout first.** CSS Grid builds the three-column page, and Flexbox handles components inside it (top bar, vote column, action buttons).
2.  **Theming with CSS variables.** All colors are defined on `:root`. A `[data-theme="dark"]` block overrides them, so no component needs separate dark styles.
3.  **Rendering posts with JavaScript.** Posts are stored as an array of objects and rendered into the DOM by a template function. Adding a post means adding one object.
4.  **Event delegation.** One click listener on the feed handles every button in every post, instead of one listener per button.
5.  **Persistence.** The chosen theme is saved to `localStorage`. If nothing is saved, the OS preference (`prefers-color-scheme`) is used.

-----

## Challenges

  - **Flash of the wrong theme on reload.** Applying the theme only at the end of the page makes dark mode users briefly see a white page. A small inline script in `<head>` sets `data-theme` before the CSS paints, which fixes this.
  - **Keeping vote scores correct.** The base score and the user's vote (-1, 0, or 1) are stored separately, so clicking an active arrow again cleanly undoes the vote.
  - **Accessibility.** The toggle and vote buttons use ARIA attributes, and all interactive elements have visible focus outlines.
  - **Broken images.** If an image fails to load, it is removed so the layout does not break.
