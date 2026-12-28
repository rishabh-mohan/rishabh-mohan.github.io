const sections = ['Intro', 'Demo', 'Inspiration', 'Implementation', 'Impact', 'Check It Out'];
// A project can name its own six sections; otherwise it uses the shared labels above.
const labelsFor = project => project.sections || sections;

const projects = [
  {
    name: 'Beeline',
    icon: 'beeline-icon.svg',
    tagline: 'Pin notes on your local site and send them to Claude Code or Codex.',
    detail: [
      'Beeline lets you point at the part of a page you want changed and leave a note on it. Your coding agent makes the change, and you review it on the page.',
      'The site has a short demo you can click through. A sample note changes a headline, then asks you to approve the result.',
      'Three buttons on a page can all say “View trail”. Telling an agent which one you mean takes longer than pointing at it.',
      'A Chrome extension draws the pins over your page. A Windows desktop app passes them to the agent you already use, so your site needs no extra code.',
      'You can send several notes at once and check each fix where it happened. Undo restores the files your agent changed in the last batch.',
      'Beeline is in private preview for Chrome on Windows. There is no public download yet, but you can try the demo on its site.'
    ],
    image: ['beeline-pin.webp', 'Beeline demo: a note pinned to a headline on a sample mountain website', 1140, 811],
    links: [['Try Beeline', 'https://rishabh-mohan.github.io/beeline/']]
  },
  {
    name: 'Brightspace Canvas Wrapper',
    icon: 'brightspace-icon.png',
    tagline: 'A Chrome and Firefox extension that gives Brightspace a Canvas-style dashboard.',
    detail: [
      'A browser extension that brings courses, deadlines and grades into one Canvas-style dashboard for Brightspace students. Available for Chrome and Firefox.',
      'The real extension, running on two made-up classes. Open a course to browse its modules, assignments and announcements, try what-if grades, or check the calendar.',
      'Coursework is often spread across several sites. The wrapper brings Brightspace, Gradescope and Ed Discussion together, combining matching assignments to avoid duplicate reminders.',
      'The JavaScript extension uses an existing school sign-in to show course modules, pinned resources, file submissions and discussion replies in one interface.',
      'Students can plan ahead with a shared calendar and estimate grade outcomes with what-if scores that account for dropped assignments.',
      'Install from the Chrome Web Store or Firefox Add-ons, or explore the source on GitHub.'
    ],
    image: ['brightspace-demo-dashboard.webp', 'Brightspace dashboard with course cards and upcoming assignments', 1200, 708],
    // Static build of the extension on its dev-server data (website-notes/tools/build-bsx-demo.js).
    embed: 'd2l/home/#/',
    links: [['Chrome Web Store', 'https://chromewebstore.google.com/detail/brightspace-canvas-wrappe/ediicphlmlkiglmhnmfdkinefbnbckbp'], ['Firefox Add-ons', 'https://addons.mozilla.org/en-US/firefox/addon/brightspace-canvas-wrapper/'], ['GitHub', 'https://github.com/rishabh-mohan/brightspace-canvas-wrapper']]
  },
  {
    name: 'LB3 Android Port',
    icon: 'lb3-icon.svg',
    tagline: 'A clean-room static recompilation of LEGO Batman 3 (PC) for ARM64 Android.',
    detail: [
      'A port that lifts the PC game’s x86 code into C and builds it natively for Android. You supply the files from your own Steam copy.',
      'Lift the binaries with one Python command, build the APK with Gradle, then copy your game files to the phone. Gamepads and touch controls both work.',
      'Toby’s LBM_Android showed that static x86-to-C recompilation could bring PC LEGO games to Android. This project writes its own recompiler and runtime.',
      'A Python recompiler turns 104,291 functions into C11. A small VM, Win32 replacements and a Direct3D 9 to Vulkan bridge run the result.',
      'Loose-file mods load over the packed archives without unpacking them, and separate performance and eco builds trade frame rate for heat.',
      'Read the architecture and build steps on GitHub.'
    ],
    image: ['lb3-pipeline.svg', 'Diagram: your x86 game binaries are recompiled to C and built as an ARM64 Android app', 720, 400],
    links: [['LB3_Android on GitHub', 'https://github.com/rishabh-mohan/LB3_Android']]
  },
  {
    name: 'd31 + Pack Studio',
    icon: ['d31-icon.png', 'pack-studio-icon.png'],
    tagline: 'Balance study, work and rest, then create your own campaigns with Pack Studio.',
    detail: [
      'A playable life-sim prototype where daily choices shape a character’s progress. Manage time, money and stamina, prepare for exams, and explore branching stories. Pack Studio lets you create your own campaigns on Android.',
      'd31 is an independent reimplementation of Korean Student Simulator’s 31-Day Mode. Play the original game to see what it recreates.',
      'Rebuilt from 31-Day Mode, the simulation balances study, work and rest against time, money and stamina. Branching encounters respond to choices and game state.',
      'Pack Studio lets creators edit characters, places, items and story choices through forms. The Flutter game reads those campaigns from JSON content packs.',
      'Creators can start from an example campaign, add artwork and colors, and build a new scenario without changing engine code.',
      'Explore the game engine and the companion editor.'
    ],
    image: ['d31-gameplay.webp', 'd31 gameplay showing the schedule and activity choices', 466, 960],
    extra: ['pack-studio-screenshot.webp', 'Pack Studio showing its pack tools', 457, 960],
    gallery: [
      ['d31-gameplay.webp', 'd31: schedule and activity choices', 466, 960],
      ['pack-studio-screenshot.webp', 'Pack Studio: create or open a content pack', 457, 960],
      ['pack-studio-editor.webp', 'Pack Studio: edit locations, traits, characters, books and items', 1080, 2288]
    ],
    demo: 'd31',
    links: [['d31 on GitHub', 'https://github.com/rishabh-mohan/d31'], ['Pack Studio on GitHub', 'https://github.com/rishabh-mohan/pack-studio']]
  },
  {
    name: 'Currently Working On',
    tagline: 'What I’m building, contributing to and reading.',
    // This window is a list of current things, so each section is named after one.
    sections: ['This Site', 'Beeline', 'LB3 Port', 'LNReader', 'Reading', 'Brightspace'],
    detail: [
      'This portfolio: six windows you can rearrange, framed by ASCII scenery that changes theme on every shuffle.',
      'Building Beeline, which lets you pin notes on your local site for Claude Code or Codex to fix. It is in private preview.',
      'Recompiling LEGO Batman 3 for ARM64 Android, with its own x86-to-C recompiler and runtime.',
      'Contributing to LNReader, an open-source light novel reader for Android. One pull request is merged and a per-novel glossary is in review.',
      'What I’m reading now. I also wrote rr-scraper to take Royal Road serials offline as TXT, PDF or EPUB.',
      'A Chrome and Firefox extension that brings courses, deadlines and what-if grades together. Find the code for my public projects on GitHub.'
    ],
    // Currently Reading: [title, author, Goodreads page, cover in assets/].
    reading: [
      ['Mother of Learning', 'Domagoj Kurmaić', 'https://www.goodreads.com/book/show/59661342', 'books/mother-of-learning.webp'],
      ['Atomic Habits', 'James Clear', 'https://www.goodreads.com/book/show/40121378', 'books/atomic-habits.webp'],
      ['Dungeon Crawler Carl: A Parade of Horribles', 'Matt Dinniman', 'https://www.goodreads.com/book/show/228928465', 'books/parade-of-horribles.webp'],
      ['The Construction of Secret Hiding Places', 'Charles Robinson', 'https://www.goodreads.com/book/show/19440306', 'books/secret-hiding-places.webp'],
      ['Slumrat Rising: A Starbrite Man', 'Warby Picus', 'https://www.goodreads.com/book/show/199426024', 'books/slumrat-rising.webp']
    ],
    art: '+---+ +---+ +---+\n| 1 | | 2 | | 3 |\n+---+ +---+ +---+\n| 4 | | 5 | | 6 |\n+---+ +---+ +---+',
    artAlt: 'Diagram: six numbered windows in a three-by-two grid',
    links: [['Beeline', 'https://rishabh-mohan.github.io/beeline/'], ['GitHub', 'https://github.com/rishabh-mohan'], ['LNReader pull requests', 'https://github.com/lnreader/lnreader/pulls?q=author%3Arishabh-mohan'], ['rr-scraper on GitHub', 'https://github.com/rishabh-mohan/rr-scraper']]
  },
  {
    name: 'Resume',
    tagline: 'Purdue CS student who builds browser extensions, Android apps and developer tools.',
    sections: ['Skills', 'Experience', 'Academics', 'Projects', 'Tutoring', 'Full Resume'],
    detail: [
      'Languages: Java, JavaScript, Dart, Python, HTML/CSS. Frameworks: Node.js, Flutter, Playwright, FastAPI, Cheerio, PDFKit, JSZip. Tools: Git, GitHub Actions, WebExtensions, JSON, ADB, Regex. Familiar: SQL (basic joins), R, LaTeX.',
      'Technical Systems Analyst Intern at Ayris Global (May 2024 – July 2026, part-time; full-time summers): led a two-person team that drafted the provisional patent application for the Assure PAT payment-testing platform, ran functional and visual QA, and helped present it to Discover’s certification teams.',
      'B.S. in Computer Science at Purdue University, 3.92 GPA, expected May 2029. Adlai E. Stevenson High School, Highest Honors, 4.25 weighted GPA.',
      'Beeline (visual feedback tool for coding agents), Brightspace Canvas Wrapper (Chrome and Firefox extension), LB3 Android Port (x86-to-C static recompilation), d31 + Pack Studio (Flutter simulation engine and editor), rr-scraper (Node.js offline-reading exporter), Better Google Home (smart display interface for Home Assistant), and Gemini Bridge (Python OpenAI-compatible server).',
      'Lead Math Tutor at Eye Level Learning Center (Nov 2024 – Aug 2026): tutored 200+ students from pre-K through trigonometry and redesigned a grading workflow most tutors adopted.',
      'Download the full one-page resume as a PDF, or find me on LinkedIn and GitHub.'
    ],
    art: ' ____________\n|            |\n|   RESUME   |\n|  --------  |\n|  --------  |\n|  -----     |\n|____________|',
    artAlt: 'Drawing of a one-page resume',
    links: [['Resume (PDF)', 'assets/Rishabh-Mohan-Resume.pdf'], ['LinkedIn', 'https://www.linkedin.com/in/mohan-rishabh'], ['GitHub', 'https://github.com/rishabh-mohan']]
  }
];
