# Redesign notes

What was left out of this build, and why. This file and `redesign-review/` are not in the built site.

## To do before launch

1. **Résumé.** v8.3 wasn't available where this was built, so the résumé link and all résumé files are gone from this branch. If this goes live as is, `/Aimen_Altaiyeb_Resume.pdf` and the three older addresses will show the 404 page. Save v8.3 as `public/Aimen_Altaiyeb_Resume.pdf` and all of them come back at the next build.
2. **Pictures.** There was no `portfolio-shots` branch on GitHub, so no page has pictures yet. The slots are ready: see "Pictures" in `DESIGN.md`.
3. **"See every screen"** on the home page leads to Work, which shows no screens until the pictures are in. The words are unchanged.

## Left out: pictures

| Slot | What was removed |
| --- | --- |
| R1 | The phone clip, its Pause button and "Ramblett, recorded on an iPhone." The panels stay, with larger text on Home and two columns on Ramblett. |
| R2, R3 | The wide web shots and their captions |
| R4 to R7 | The phone shots and their captions |
| D1, D2 | Both comparisons and their text, plus the heading "Nothing visual changed without a before and after I approved" and the line under it |
| D3 | The comparison, "Measured against Apple's own apps" and its text |
| G1, G2 | The pictures only. Both projects are text. godaddy.com couldn't be reached from the build session. |
| V1 | The picture only. The project is text. |

## Left out: missing information

- The tester result on the Ramblett page
- Both open-source repos on Home and Work, with the "Open source" section and its link on Work
- The number of device sizes tested and the number of changes flagged, on the build page

## Small choices

- Pause on "By hand / Automated" shows the whole chart instead of freezing halfway, as in the design code.
- With reduced motion on, the animations start still, but Play still works.
- The 404 page has its own few words, because the design has none for it.
- `llms.txt` is gone: it was made from the old site's text. `vercel.json` is gone: it sent every address to the home page.
- The clip, theme-matched pictures and comparisons were tested with throwaway files that aren't in the repo.
