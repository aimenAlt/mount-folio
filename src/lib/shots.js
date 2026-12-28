/**
 * Every picture and clip on the site, by name. A page shows a shot only when it
 * is listed here; otherwise its slot is left out and the layout closes up.
 *
 * Files live in public/shots/ as <file>.avif, <file>.webp and <file>.jpg:
 *
 * `half: true` means there is also an <file>-half.avif and .webp at half the size,
 * for phones. Use `any` in place of light and dark when there is one version. The clip's
 * files are its posters, each with an <file>.mp4 beside it.
 *
 * Names: clip, sortedDay, calendarWeek, capture, sortedItems, todos, reminder,
 * glassBefore, glassAfter, barBefore, barAfter, tabRamblett, tabAppleMusic,
 * domainPage, rightToLeft.
 * DESIGN.md says which slot of the design each one fills.
 */
export const shots = {
  sortedDay: {
    width: 2240,
    height: 1400,
    half: true,
    alt: 'Ramblett on the web. One capture was saved as an event, a to-do and a note, shown above a list of to-dos.',
    light: 'sorted-day-light',
    dark: 'sorted-day-dark'
  },
  calendarWeek: {
    width: 2240,
    height: 1400,
    half: true,
    alt: 'The week view of the Ramblett calendar on the web, with five events and a to-do on their days.',
    light: 'calendar-week-light',
    dark: 'calendar-week-dark'
  }
};

export const has = (...names) => names.every((name) => shots[name]);
