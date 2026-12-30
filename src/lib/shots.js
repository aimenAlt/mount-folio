/**
 * Every picture and clip on the site, by name. A page shows a shot only when it
 * is listed here; otherwise its slot is left out and the layout closes up.
 *
 * Files live in public/shots/ as <file>.webp and <file>.jpg (no AVIF: a real iPhone failed to show one):
 *
 * `half: true` means there is also an <file>-half.webp at half the size,
 * for phones. Use `any` in place of light and dark when there is one version. A clip's
 * files are its posters, each with an <file>.mp4 beside it.
 *
 * Names: clip, sortedDay, calendarWeek, capture, sortedItems, todos, reminder,
 * glassBefore, glassAfter, barBefore, barAfter, tabRamblett, tabAppleMusic,
 * mimiClip, mimiSpending, mimiQuestions, mimiIous, domainPage, domainPagePhone, rightToLeft.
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
    alt: 'The week view of the Ramblett calendar on the web, with events and to-dos on their days.',
    light: 'calendar-week-light',
    dark: 'calendar-week-dark'
  },
  clip: {
    width: 886,
    height: 1920,
    alt: 'Ramblett on iPhone. One typed sentence was saved as a dentist event, a to-do and a note.',
    light: 'clip-light',
    dark: 'clip-dark'
  },
  capture: {
    width: 1000,
    height: 2173,
    alt: 'Typing into the Ramblett capture box on iPhone. Under the words it says they look like an event, a to-do and a note.',
    light: 'capture-light',
    dark: 'capture-dark'
  },
  sortedItems: {
    width: 1000,
    height: 2173,
    alt: 'A Ramblett card on iPhone showing what one capture became: an event, a to-do and a note.',
    light: 'sorted-items-light',
    dark: 'sorted-items-dark'
  },
  mimiClip: {
    width: 886,
    height: 1926,
    alt: 'Mimi Money on iPhone. One large number shows what is safe to spend until payday and what that is per day. Under it, a purchase is waiting for an answer.',
    light: 'mimi-walkthrough-light',
    dark: 'mimi-walkthrough-dark'
  },
  mimiSpending: {
    width: 1000,
    height: 2174,
    alt: 'The spending screen of Mimi Money on iPhone. A ring shows the month by category, with the change since last month beside each one.',
    light: 'mimi-spending-light',
    dark: 'mimi-spending-dark'
  },
  mimiQuestions: {
    width: 1000,
    height: 2174,
    alt: 'The questions screen of Mimi Money on iPhone. It asks what a purchase was for, suggests two answers and can remember the choice.',
    light: 'mimi-questions-light',
    dark: 'mimi-questions-dark'
  },
  mimiIous: {
    width: 1000,
    height: 2174,
    alt: 'The IOUs screen of Mimi Money on iPhone. Two totals, owed to you and what you owe, above the people and dates.',
    light: 'mimi-ious-light',
    dark: 'mimi-ious-dark'
  },
  domainPage: {
    width: 2240,
    height: 1400,
    half: true,
    alt: 'The public page of domain extensions on godaddy.com. A table lists domain extensions with a Register Now button each, beside a search box and filters for status and category. Business is chosen.',
    any: 'domain-page'
  },
  domainPagePhone: {
    width: 694,
    height: 669,
    alt: 'Part of the table on the public page of domain extensions on godaddy.com: agency, associates, business, careers and center, each with a Register Now button.',
    any: 'domain-page-phone'
  }
};

export const has = (...names) => names.every((name) => shots[name]);
