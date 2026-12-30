/**
 * Every sentence about GoDaddy, so that one can be changed without touching the layout.
 * DESIGN.md says what Aimen confirmed. The ReleaseSteps animation keeps its own words.
 */

/** What Home and the GoDaddy page both say. */
export const GODADDY_ROLES = 'Software Development Engineer II since January 2025. Software Development Engineer from July 2022.';

/** The rows on Home, in this order. */
export const GODADDY = [
  {
    title: 'Customer-facing website',
    text: "My main work is with the business side: with the marketing team, I build web pages, components and experiments in React and Node.js and put them live. I'm on the website's on-call rotation.",
    result: 'GoDaddy, Afternic and 123 Reg share its component library.'
  },
  {
    title: 'Release automation',
    text: 'I built the system that turns each component library release into a checked pull request on the website.',
    result: 'Nine out of ten library releases now merge into the site within 4.9 days, down from 12.8 with my first workflow. Since May 2026, 39 automated updates have merged.'
  },
  {
    title: 'Domain product page',
    text: 'I rebuilt the page of domain extensions and extended its connections to the services that check whether a domain is available and start the purchase.',
    result: 'It now runs on the shared component library.'
  }
];

export const GODADDY_GLANCE = 'Web pages, experiments and release automation';

export const GODADDY_DESCRIPTION = 'My work at GoDaddy: web pages and experiments with the marketing team, release automation, and shared React components for three brands.';

/** The GoDaddy page, top to bottom. */
export const GODADDY_PAGE = {
  title: 'GoDaddy',
  intro: 'With my team, I build and maintain the customer-facing side of godaddy.com in React, TypeScript and Node.js. My main work is with the business side of the company. I also build shared components and release tools that other engineers use.',
  marketing: {
    title: 'Working with the marketing team',
    lead: 'I work with the marketing team to build web pages, components and experiments and put them live on godaddy.com.',
    text: 'An experiment, or A/B test, shows visitors two versions to see which one works better. Four components that began as experiments are now production components any page can use.'
  },
  releases: {
    title: 'Release automation',
    lead: 'The website is built from a shared component library. Each new version of that library has to be brought into the website, and that used to be done by hand.',
    text: "I started with a workflow that engineers could run from GitHub. Then I wrote the design doc for a system that starts on its own, and built it with GitHub Actions, Node.js, Changesets and Syncpack. Each library release now becomes a checked pull request, which is a proposed change to the website's code.",
    numbers: [
      ['4.9 days', "or less for nine out of ten library releases to be added to the website's code. With my first workflow it was 12.8 days."],
      ['1 day', 'for a typical release. With my first workflow it was 2.8 days.'],
      ['39', "automated library updates added to the website's code since May 2026. They include work from other teams."]
    ]
  },
  components: {
    title: 'Shared components for three brands',
    lead: 'GoDaddy, Afternic and 123 Reg share one React and TypeScript component library. I extend it so each brand keeps its own look without separate copies of the code.',
    rows: [
      ['Right-to-left layout', "I added right-to-left support with CSS logical properties, so the same component reads correctly in Arabic and English. I'm a native Arabic speaker, and teammates ask me to review Arabic pages."],
      ['Brand themes', 'I designed a theming approach that replaced one-off style settings, and the team rolled it out.'],
      ['React 19', 'I helped move the library and the website from React 18 to 19.'],
      ['Merge queue', 'I rolled out a merge queue for the library: changes line up, and each one is tested before it goes in. A browser test that fails gets another try, and tests that give inconsistent results are reported.']
    ]
  },
  domain: {
    title: 'Domain product page',
    lead: "I rebuilt GoDaddy's page of domain extensions on the shared library. The table took the most work: hundreds of extensions you can search, filter and register.",
    text: "I worked on the React components, the server code that prepares the data, the content template and the Cypress tests. I also extended the page's connections to the services that check whether a domain is available and start the purchase.",
    caption: 'From the public page on godaddy.com.'
  },
  running: {
    title: 'Keeping the website running',
    text: "With my team, I maintain the Node.js layer that turns content into web pages. I connect it to the company services for navigation, search and brand settings. I've taken about 20 turns on the website's on-call rotation since 2022."
  },
  team: {
    title: 'How I work with a team',
    rows: [
      ['I write the plan first', 'My design docs cover layering, sticky headers and release automation. They let the team question an idea before anyone builds it.'],
      ["I review other people's code", "I've reviewed about 400 pull requests from other engineers since 2022."],
      ['CI/CD questions come to me', "Our program manager named me the team's go-to person for CI/CD, the automatic testing and releasing of code."]
    ]
  }
};
