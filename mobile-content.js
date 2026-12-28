// Mobile copy checked against public repository READMEs and local project READMEs, December 2026.
// Public sources: github.com/rishabh-mohan/{brightspace-canvas-wrapper,beeline,d31,pack-studio,LB3_Android,rr-scraper,better-google-home,hydrogen-bridge}.
// Additional local source: canvas-personal.
// Shared introductions live in projects.js; these are mobile-only supporting details.
// Detail follows the order in projects.js: Brightspace, Beeline, LB3, then d31. `now` is the project's current status.
// Order highlights by everyday usefulness, not implementation effort or release history.
const mobileProjectDetails = {
  'Brightspace Canvas Wrapper': {
    stack: ['JavaScript', 'Browser extension', 'Brightspace'],
    image: ['brightspace-whatif.webp', 'Grades page in What-If mode with edited scores and a recalculated total, shown with sample courses', 1200, 750],
    now: 'Faster pages, saved what-if changes and a notice when a final grade is posted.',
    highlights: [
      'See what is due next, open course materials and check grades from one dashboard.',
      'Bring Gradescope and Ed Discussion assignments into the same task lists and calendar, without duplicate reminders.',
      'Try what-if scores to see how upcoming assignments could affect a course grade.',
      'Download a whole course as a .zip, export the calendar and set optional reminders.',
      'Everything runs in your browser with your own school sign-in. Your data isn’t sent anywhere else.'
    ]
  },
  'd31 + Pack Studio': {
    stack: ['Dart', 'Flutter', 'JSON content packs', 'Android'],
    highlights: [
      'Make your own campaigns by editing characters, places and story choices through forms.'
    ]
  },
  'Beeline': {
    stack: ['Rust', 'Tauri', 'JavaScript', 'Chrome extension'],
    now: 'Getting the private preview ready for testers.',
    // A second picture, shown after the first paragraph.
    image: ['beeline-review.webp', 'Beeline demo: the changed headline with its pin marked done and an Approve button', 1140, 811],
    highlights: [
      'Point at an element and write a note, so you don’t have to describe which button you mean.',
      'Go through a whole page first, then send every note to Claude Code or Codex at once.',
      'Approve each change on the page, or undo the last batch. Beeline warns you if you have edited a file since.',
      'Works with any framework on a local site, with no code to add and no account.'
    ]
  },
  'LB3 Android Port': {
    stack: ['C', 'Python', 'Android NDK', 'Vulkan'],
    highlights: [
      'Recompiles your own PC copy of the game into a native ARM64 app.',
      'Works with gamepads or on-screen touch controls, and loads loose-file mods.'
    ]
  }
};

// "Currently working on", after the project cards: [name, text, link label, address, picture].
// Nothing here repeats a project card above, and "Also built" leaves out anything listed here.
const mobileNow = [
  ['Better Google Home', 'Bringing the old Google Home features back to a Lenovo Smart Display: weather, calendar and news cards, timers, a morning briefing and step-by-step recipes. Built by directing AI coding agents.', 'GitHub', 'https://github.com/rishabh-mohan/better-google-home',
    ['google-home.webp', 'Better Google Home on a smart display: weather, calendar, to-do and news cards', 1280, 800]],
  ['LNReader', 'Using AI agents to contribute to an open-source light novel reader for Android. A Global Search shortcut is merged, and a per-novel glossary is in review.', 'Pull requests', 'https://github.com/lnreader/lnreader/pulls?q=author%3Arishabh-mohan']
];

// "Also built": one line each.
const mobileAdditionalProjects = [
  { name: 'rr-scraper', description: 'command-line tool that saves web fiction as TXT, PDF or EPUB', links: [['GitHub', 'https://github.com/rishabh-mohan/rr-scraper']] },
  { name: 'gemini-api', description: 'command-line client for Gemini Enterprise', links: [['GitHub', 'https://github.com/rishabh-mohan/gemini-api']] },
  { name: 'Gemini Bridge', description: 'local OpenAI-compatible server for Gemini Enterprise, AI-directed', links: [['GitHub', 'https://github.com/rishabh-mohan/hydrogen-bridge']] }
];

// Background facts from the resume and applicant profile; no inferred proficiency ratings.
const mobileBackground = {
  intro: 'I’m Rishabh, a computer science student at Purdue. I build tools for everyday tasks, such as keeping up with coursework and fixing web pages. I’m building Beeline, which sends notes from a page to a coding agent. I’ve also tested payment software and tutored math.',
  experience: [
    {
      role: 'Technical Systems Analyst Intern', org: 'Ayris Global', dates: 'May 2024 to July 2026, full-time in summer',
      bullets: [
        'Tested payment acceptance workflows in Assure PAT, a payment-testing platform. Documented reproducible edge cases and tracked defects through structured reports.',
        'Led a two-person team that drafted the provisional patent application for Assure PAT, putting its test-card request and assignment workflows into written definitions.'
      ]
    },
    {
      role: 'Lead Math Tutor', org: 'Eye Level Learning Center', dates: 'Nov 2024 to Aug 2026',
      bullets: [
        'Tutored 200+ students, from pre-K through trigonometry, with individual plans that ran six months or more.',
        'Redesigned the center’s paper grading workflow. Most tutors adopted it.'
      ]
    }
  ],
  skills: [
    { name: 'Languages', description: 'Python is working knowledge.', tools: ['Java', 'JavaScript', 'HTML/CSS', 'Python'] },
    { name: 'Libraries & tools', description: 'For browser extensions, command-line tools and tests.', tools: ['Node.js', 'Playwright', 'Cheerio', 'WebExtensions', 'Git', 'GitHub Actions', 'Automated testing', 'Regex'] },
    { name: 'Used in AI-directed work', description: 'Projects where I directed AI coding agents.', tools: ['Dart/Flutter', 'TypeScript/React Native', 'Rust/Tauri', 'C/C++', 'Android NDK', 'Vulkan'] },
    { name: 'Familiar', description: 'I’ve used these, but less often.', tools: ['SQL (basic joins)', 'R', 'LaTeX'] }
  ],
  education: [
    { school: 'Purdue University', qualification: 'B.S. in Computer Science', note: '3.92 GPA · Expected May 2029 · first-year on an accelerated plan. Coursework: Object-Oriented Programming (Java), Statistics' },
    { school: 'Adlai E. Stevenson High School', qualification: 'Highest Honors', note: 'Graduated May 2026' }
  ]
};
