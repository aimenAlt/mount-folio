/**
 * Every picture and clip on the site, by name. A page shows a shot only when it
 * is listed here; otherwise its slot is left out and the layout closes up.
 *
 * Files live in public/shots/ as <file>.avif, <file>.webp and <file>.jpg:
 *
 *   sortedDay: { width: 2560, height: 1600, alt: '...', light: 'sorted-day-light', dark: 'sorted-day-dark' }
 *
 * Use `any` in place of light and dark when there is one version. The clip's
 * files are its posters, each with an <file>.mp4 beside it.
 *
 * Names: clip, sortedDay, calendarWeek, capture, sortedItems, todos, reminder,
 * glassBefore, glassAfter, barBefore, barAfter, tabRamblett, tabAppleMusic,
 * domainPage, rightToLeft.
 * DESIGN.md says which slot of the design each one fills.
 */
export const shots = {};

export const has = (...names) => names.every((name) => shots[name]);
