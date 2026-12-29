# Redesign notes

What was left out of this build, and why. This file and `redesign-review/` are not in the built site.

## To do before launch

1. **Two Android pictures** (R6 to-dos, R7 a reminder), from the emulator on the Mac. Until then the phone rows show two pictures at their normal size.
2. **Dark pictures over a morning or midday scene.** Aimen, December 29: "dark mode but doesn't need to be in the night background". All five dark ones are night now.

## Pictures

| Slot | State |
| --- | --- |
| R1 | In, light and dark: loops of the real app in Apple's iPhone simulator, made-up content, opening on the saved card. The dark one starts with the sentence already typed; a take with the typing follows. The caption says "Ramblett on iPhone.", because it was not filmed on a phone in someone's hand. |
| R2, R3 | In (web), both on the photo background. Aimen, December 29: show the drawn background too. The calendar week gets it. |
| R4, R5 | In, light and dark, iPhone simulator, both on the drawn background. Sorted items gets the photo background. |
| R6, R7 | Missing: Android emulator |
| D1, D2 | Missing: our old pictures of the rejected versions show private content. They need to be made again. |
| D3 | Left out. It needs a picture of Apple Music, with other people's album covers in it. |
| G1 | In. The gTLD table on godaddy.com/domains/gtld-domain-names, December 29, 2026, with the Business filter on. Aimen: the table took the most effort. GoDaddy turns automated browsers away, so it comes from an ordinary browser window. |
| G2 | Missing: which public page shows the right-to-left layout? |
| V1 | Left out. No picture of the internal store app exists. |

## Left out: missing information

- The tester result on the Ramblett page
- Both open-source repos on Home and Work, with the "Open source" section and its link on Work
- The number of device sizes tested and the number of changes flagged, on the build page

## Small choices

- Pause on "By hand / Automated" shows the whole chart instead of freezing halfway, as in the design code.
- With reduced motion on, the animations start still, but Play still works.
- Work has no Ramblett on it (Aimen, December 29: it has its own page). On a phone the header has room for one page link: Work, or Ramblett when you are on Work.
- The 404 page has its own few words, because the design has none for it.
- `llms.txt` is gone: it was made from the old site's text. `vercel.json` is gone: it sent every address to the home page.
- The clip, theme-matched pictures and comparisons were tested with throwaway files that aren't in the repo.
