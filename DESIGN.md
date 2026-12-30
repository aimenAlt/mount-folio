# Design

The approved look of altaiyeb.info. Check changes against this file so the pages stay consistent.

## Colors

Theme colors are CSS variables in `src/styles/_themes.scss`. Colors that never change are in `src/styles/_tokens.scss`.

| Variable | Use | Light | Dark |
| --- | --- | --- | --- |
| `--bg` | Page | `#F6F7FA` | `#10132A` |
| `--ink` | Text, links | `#141830` | `#F2F3FA` |
| `--soft` | Supporting text | `#50556E` | `#B3B8D3` |
| `--line` | Rules, borders | `#D5D9E4` | `#343A60` |
| `--stage` | Navy panels | `#1D2556` | `#262F6B` |
| `--mimi` | Mimi Money's green panel | `#0F3B32` | `#174137` |
| `--mac` | "The system does this" | `#4A58A0` | `#96A6EE` |
| `--flow-*` | Agents animation | see `_themes.scss` | see `_themes.scss` |

| Fixed | Use | Value |
| --- | --- | --- |
| `$amber` | Main button, people, highlights, focus ring | `#FFB347` (hover `#FFC46E`) |
| `$on-amber` | Text on amber | `#141830` |
| `$on-stage` | Text on a navy panel | `#FFFFFF` |
| `$on-stage-soft` | Supporting text on a navy panel | `#CDD3F2` |
| `$on-mimi-soft` | Supporting text on the green panel | `#CBE2DA` |

- Text must meet WCAG AA in both themes.
- Never use amber for text on the page background.
- If `--bg` changes, also change it in `index.html` and `src/lib/theme.js`, which color the browser bar.

## Type

Schibsted Grotesk, served from `public/fonts` (SIL Open Font License, `OFL.txt`). Weights 400, 500, 600 and 700. Body is 18 px with a line height of 1.5. Nothing is smaller than 16 px.

| Class or token | Use | Size |
| --- | --- | --- |
| `.hero__title` | Home h1 | 42 to 66 px |
| `.page-title` | Other h1s | 42 to 72 px |
| `.section-title` | Section h2 | 34 to 48 px |
| `.stage-title` | h2 on a navy panel | 28 to 36 px |
| `.item-title` | h3 in a row | 22 px |
| `$text-large` | Statements | 21 to 27 px |
| `$text-intro`, `$text-lead` | Text under a title | 18 to 21 px |

Large titles are bold with tight spacing, from -0.02em to -0.03em.

## Spacing and shape

- Content is at most 1160 px wide, with 20 to 48 px at the sides (`.wrap`).
- 72 to 120 px between sections (`$section-gap`).
- The phone layout starts at 700 px and below. Pages must work at 320 px with no sideways scrolling.
- Corners: 28 px panels, 24 px cards, 26 px phone pictures, 20 px wide pictures, 12 px buttons.
- No shadows, gradients or background effects.

## Components

- **Main button** (`.cta`): amber, 48 px tall, for email only.
- **Navigation**: Home, Ramblett, GoDaddy, Other projects (Aimen, December 29). Under Other projects: Mimi Money and Open source, as a menu on hover and by keyboard, and as links at the top of that page. Up to 900 px the pages have a row of their own, so nothing is hidden behind a button. The old `/work/` leads on to `/godaddy/`.
- **At a glance** (`.glance`): under the top of Home, everything he made in four short lines with icons. The idea is from ch.sh, the site Aimen took as a starting point: see it all at once, then read. Under it the last 30 days on GitHub (`.activity`), read once a day by `scripts/activity.mjs`; the sentence beside it says that agents write most of it.
- **Links** (`.tap`): underlined, at least 44 px tall. `.link-strong` marks the next step in a section.
- **Row** (`.row`): columns between thin rules, stacked on phones.
- **Navy panel** (`.stage`): for Ramblett.
- **Green panel** (`.mimi`): for Mimi Money, in the app's own color. It comes after GoDaddy and stays smaller than Ramblett, which is the star.
- **Theme switch**: a moon in light, a sun in dark: the theme it switches to. Screen readers hear it in words. The system decides until a visitor chooses. Every picture of Ramblett and the film exist in both themes and change with it: the new pictures are loaded first, then the browser fades the page over (no fade with reduced motion).
- **Shot, Clip**: pictures and the phone recordings. See below.
- **AgentFlow, ReleaseSteps**: the two animations.

## Motion

- Anything that moves uses `useAutoplay`: it starts by itself, loops, stops offscreen or in a hidden tab, and has a Pause button.
- With reduced motion on, everything starts still and shows its full state. Visitors can still press Play.
- Pausing "By hand / Automated" shows the whole chart, as in the design.

## Pictures

`src/lib/shots.js` lists every picture. If a shot isn't listed, its slot disappears and the layout closes up. Never add a placeholder, a stock picture or a made-up screen.

To add one:

1. Put `<file>.webp` and `<file>.jpg` in `public/shots/` (no AVIF: a real iPhone failed to show one). About 1000 px wide is enough for phones and 2240 px for wide shots, which also get `<file>-half.webp` at half that size and `half: true`. The clip also needs `<file>.mp4`: H.264, no sound.
2. Add it to `shots` with its width, height, alt text and `light` and `dark` files, or `any` if there is only one.

| Name | Design slot | Where |
| --- | --- | --- |
| `clip` | R1 | Home hero, top of Ramblett |
| `sortedDay` | R2 | Home |
| `calendarWeek` | R3 | Ramblett |
| `capture`, `sortedItems`, `todos`, `reminder` | R4 to R7 | Ramblett |
| `glassBefore`, `glassAfter` | D1 | Ramblett, only as a pair |
| `barBefore`, `barAfter` | D2 | Ramblett, only as a pair |
| `tabRamblett`, `tabAppleMusic` | D3 | Ramblett, only as a pair |
| `mimiClip`, `mimiSpending` | none, added December 29 | Home and Other projects, only together |
| `mimiQuestions`, `mimiIous` | none, added December 29 | Other projects |
| `domainPage` | G1 | GoDaddy, wider than 640 px |
| `domainPagePhone` | G1 | GoDaddy, up to 640 px |
| `rightToLeft` | G2 | not shown yet |

`domainPagePhone` is cut from `domain-page.jpg`: the first five rows of the table, with the column of extension names set next to the column of Register Now buttons. The "Now available for registration" column between them is left out, so that the rest can be read on a phone.

The overview on Home shows GoDaddy's own logo on its teal (#1bdbdb), unchanged, as the employer (Aimen, December 29, 2026). It is the one color outside the palette.

## GoDaddy page

In this order: the head (title, intro, roles), Working with the marketing team, Release automation (three numbers, then ReleaseSteps), Shared components for three brands, Domain product page, Keeping the website running, How I work with a team. The work with the business side comes first because it is Aimen's main work there (December 29, 2026); on Home it is the first GoDaddy row, before Release automation and Domain product page. The words are in `src/lib/godaddy.js`.

Aimen confirmed the details on December 29, 2026. "8 engineers" stays out, because it only counted who merged. 4.9 days is the leading number, on Home too. The numbers from before are never tied to his first workflow: that reads as if his own work had made it slow. Nothing about brand themes: the UX team developed that system, not he or his team. He did the whole move to React 19 on his own, in the library and in the rendering layer, so never "helped".

Ramblett is not in private beta (Aimen, December 29, 2026): anyone can use it on the web. Only the iPhone and Android apps are in beta.

## Words

Every claim comes from the approved design, and GoDaddy's from the details Aimen confirmed. Don't add numbers or claims, and never publish text in square brackets. `[PHONE_1]` and `[EMAIL_1]` in the privacy example are real content.
