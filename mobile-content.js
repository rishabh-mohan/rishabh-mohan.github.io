// Mobile copy checked against public repository READMEs and local project READMEs, December 2026.
// Public sources: github.com/rishabh-mohan/{brightspace-canvas-wrapper,beeline,d31,pack-studio,LB3_Android,rr-scraper,better-google-home,hydrogen-bridge,purdue-registration-planner}.
// Additional local sources: canvas-personal, purdue/purdue-course-request-planner.
// Shared introductions live in projects.js; these are mobile-only supporting details.
// Beeline and Brightspace get the most detail, then LB3, then d31. `now` is the project's current status.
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
      'Follow the bee to see which element your agent is working on.',
      'Approve each change on the page, or undo the last batch. Beeline warns you if you have edited a file since.',
      'Link two elements in one note when a change involves both.',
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

// Repository links for the one-line "Also built" entries taken from the resume text.
const mobileBuildLinks = {
  'rr-scraper': 'https://github.com/rishabh-mohan/rr-scraper',
  'Gemini Bridge': 'https://github.com/rishabh-mohan/hydrogen-bridge'
};

// "Currently working on", after the project cards: [name, text, link label, address, picture].
// Nothing here repeats a project card above, and "Also built" leaves out anything listed here.
const mobileNow = [
  ['Better Google Home', 'Bringing the old Google Home features back to a Lenovo Smart Display: weather, calendar and news cards, timers, a morning briefing and step-by-step recipes.', 'GitHub', 'https://github.com/rishabh-mohan/better-google-home',
    ['google-home.webp', 'Better Google Home on a smart display: weather, calendar, to-do and news cards', 1280, 800]],
  ['LNReader', 'Contributing to an open-source light novel reader for Android. A Global Search shortcut is merged, and a per-novel glossary is in review.', 'Pull requests', 'https://github.com/lnreader/lnreader/pulls?q=author%3Arishabh-mohan']
];

const mobileAdditionalProjects = [
  {
    name: 'Purdue Course Request Planner',
    description: 'extension prototype that previews a weekly timetable',
    links: [['GitHub', 'https://github.com/rishabh-mohan/purdue-registration-planner']]
  }
];

// Background facts from the resume and applicant profile; no inferred proficiency ratings.
const mobileBackground = {
  intro: 'I’m Rishabh, a computer science student at Purdue. I build tools for everyday tasks, such as keeping up with coursework and fixing web pages. I’m building Beeline, which sends notes from a page to a coding agent. I’ve also tested payment software and tutored math.',
  experience: [
    {
      role: 'Technical Systems Analyst Intern', org: 'Ayris Global', dates: 'May 2024 to July 2026, full-time in summer',
      bullets: [
        'Led a two-person team that drafted the provisional patent application for Assure PAT, including how test cards are requested and assigned.',
        'Ran functional and visual QA on Assure PAT, documenting reproducible edge cases and tracking defects through structured reports.',
        'Helped present the platform to Discover’s certification, production and acceptance teams.'
      ]
    },
    {
      role: 'Lead Math Tutor', org: 'Eye Level Learning Center', dates: 'Nov 2024 to Aug 2026',
      bullets: [
        'Tutored 200+ students, from pre-K through trigonometry.',
        'Redesigned a grading workflow that most tutors adopted.'
      ]
    }
  ],
  skills: [
    { name: 'Web tools & automation', description: 'Browser extensions, web pages and command-line tools.', tools: ['JavaScript', 'HTML/CSS', 'Node.js', 'Playwright', 'Cheerio'] },
    { name: 'Apps & interactive systems', description: 'Games, content editors and simulation engines.', tools: ['Java', 'Dart', 'Flutter', 'JSON'] },
    { name: 'Testing & collaboration', description: 'Reproducing bugs, writing them up and automating tests.', tools: ['Functional QA', 'Visual QA', 'Git', 'GitHub Actions', 'Python'] }
  ],
  education: [
    { school: 'Purdue University', qualification: 'B.S. in Computer Science', note: '3.92 GPA · Expected May 2029 · accelerated degree plan' },
    { school: 'Adlai E. Stevenson High School', qualification: 'Highest Honors', note: '4.25 weighted GPA' }
  ]
};
