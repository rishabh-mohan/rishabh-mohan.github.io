// Mobile copy checked against public repository READMEs and local project READMEs, December 2026.
// Public sources: github.com/rishabh-mohan/{brightspace-canvas-wrapper,beeline,d31,pack-studio,LB3_Android,rr-scraper,better-google-home,hydrogen-bridge,purdue-registration-planner}.
// Additional local sources: canvas-personal, purdue/purdue-course-request-planner.
// Shared introductions live in projects.js; these are mobile-only supporting details.
// Order highlights by everyday usefulness, not implementation effort or release history.
const mobileProjectDetails = {
  'Brightspace Canvas Wrapper': {
    stack: ['JavaScript', 'Browser extension', 'Brightspace'],
    highlights: [
      'See what is due next, open course materials and check grades from one dashboard.',
      'Bring Gradescope and Ed Discussion assignments into the same task lists and calendar, without duplicate reminders.',
      'Try what-if scores to see how upcoming assignments could affect a course grade.',
      'Used by about 20 people. Version 1.7.0 adds course .zip downloads, calendar export and optional reminders.'
    ]
  },
  'd31 + Pack Studio': {
    stack: ['Dart', 'Flutter', 'JSON content packs', 'Android'],
    highlights: [
      'Balance study, work and rest while managing time, money and stamina. Branching encounters respond to choices and game state.',
      'Choose a character and traits, work toward exams, and explore different outcomes across runs.',
      'Make your own campaigns with Pack Studio: edit characters, places, items and story choices through Android forms.'
    ]
  },
  'Beeline': {
    stack: ['Rust', 'Tauri', 'JavaScript', 'Chrome extension'],
    highlights: [
      'Point at an element and write a note, so you don’t have to describe which button you mean.',
      'Send several notes to Claude Code or Codex at once.',
      'Approve each change on the page, or undo the last batch.'
    ]
  },
  'LB3 Android Port': {
    stack: ['C', 'Python', 'Android NDK', 'Vulkan'],
    highlights: [
      'Recompiles your own PC copy of the game into a native ARM64 app.',
      'Works with gamepads or on-screen touch controls.',
      'Loads loose-file mods without unpacking the game archives.'
    ]
  }
};

// Repository links for the one-line "Also built" entries taken from the resume text.
const mobileBuildLinks = {
  'rr-scraper': 'https://github.com/rishabh-mohan/rr-scraper',
  'Better Google Home': 'https://github.com/rishabh-mohan/better-google-home',
  'Gemini Bridge': 'https://github.com/rishabh-mohan/hydrogen-bridge'
};

// "Currently working on", after the project cards: [name, what is happening now, link label, address].
const mobileNow = [
  ['Beeline', 'Getting the private preview ready for testers.', 'Beeline', 'https://rishabh-mohan.github.io/beeline/'],
  ['Brightspace Canvas Wrapper', 'Faster pages, saved what-if changes and a notice when a final grade is posted.', 'GitHub', 'https://github.com/rishabh-mohan/brightspace-canvas-wrapper'],
  ['LB3 Android Port', 'Recompiling LEGO Batman 3 for ARM64 Android.', 'GitHub', 'https://github.com/rishabh-mohan/LB3_Android'],
  ['LNReader', 'One pull request is merged, and a per-novel glossary is in review.', 'Pull requests', 'https://github.com/lnreader/lnreader/pulls?q=author%3Arishabh-mohan']
];

const mobileAdditionalProjects = [
  {
    name: 'LNReader contributions',
    description: 'Changes to an open-source Android light novel reader: a merged Global Search shortcut and a per-novel glossary in review.',
    links: [['Pull requests', 'https://github.com/lnreader/lnreader/pulls?q=author%3Arishabh-mohan']]
  },
  {
    name: 'Purdue Course Request Planner',
    description: 'A Chrome extension prototype that helps Purdue students compare course requests before submitting them. It previews a weekly timetable beside UniTime and flags overlapping meetings; final assigned schedules may differ.',
    links: [['GitHub', 'https://github.com/rishabh-mohan/purdue-registration-planner']]
  }
];

// Background facts from the resume and applicant profile; no inferred proficiency ratings.
const mobileBackground = {
  intro: 'I’m Rishabh, a computer science student at Purdue. I build tools for everyday tasks, such as keeping up with coursework and fixing web pages. I’m building Beeline, which sends notes from a page to a coding agent. My experience also includes testing payment software and helping students learn math.',
  experience: [
    {
      role: 'Technical Systems Analyst Intern', org: 'Ayris Global', dates: 'May 2024 – July 2026 (part-time; full-time summers)',
      bullets: [
        'Led a two-person team that drafted the provisional patent application for Assure PAT, making sure it accurately defined the test-card request and assignment workflows.',
        'Ran functional and visual QA on Assure PAT, documenting reproducible edge cases and tracking defects through structured reports.',
        'Helped present the platform to Discover’s certification, production and acceptance teams.'
      ]
    },
    {
      role: 'Lead Math Tutor', org: 'Eye Level Learning Center', dates: 'Nov 2024 – Aug 2026',
      bullets: [
        'Tutored 200+ students, from pre-K fundamentals through trigonometry, adapting explanations to different ages and levels.',
        'Redesigned a grading workflow that most tutors adopted, making it easier for the team to review student work.'
      ]
    }
  ],
  skills: [
    { name: 'Web tools & automation', description: 'Browser interfaces, everyday workflows and offline exports.', tools: ['JavaScript', 'HTML/CSS', 'Node.js', 'Playwright', 'Cheerio'] },
    { name: 'Apps & interactive systems', description: 'Games, content editors and simulation engines.', tools: ['Java', 'Dart', 'Flutter', 'JSON'] },
    { name: 'Testing & collaboration', description: 'Reproducing issues, checking behavior and communicating changes.', tools: ['Functional QA', 'Visual QA', 'Git', 'GitHub Actions', 'Python'] }
  ],
  education: [
    { school: 'Purdue University', qualification: 'B.S. in Computer Science', note: '3.92 GPA · Expected May 2029 · accelerated degree plan' },
    { school: 'Adlai E. Stevenson High School', qualification: 'Highest Honors', note: '4.25 weighted GPA' }
  ]
};
