// Desktop-only depth for the six windows: extra blocks per section, shown under each section's paragraph
// in the grid cards and in the expanded view. Mobile never reads this file.
// Sources: each project's README and source (canvas-personal, beeline, LB3_Android, d30mode, pack-studio)
// and github.com/rishabh-mohan, December 2026. Brightspace screenshots use the extension's dev server and
// its made-up courses. No Korean Student Simulator art is used anywhere.
//
// Block types:
//   ['p', text]                                  paragraph
//   ['h', text]                                  small heading
//   ['img', file, alt, width, height, caption]   figure from assets/
//   ['list', [text, ...]]                        bullet list
//   ['steps', [[title, text], ...]]              numbered walkthrough
//   ['stats', [[value, label], ...]]             row of number tiles
//   ['code', text, caption]                      monospace sample
//   ['tags', [text, ...]]                        small labels

// Desktop replaces a project's main image without changing the mobile one.
const desktopImages = {
  'Brightspace Canvas Wrapper': ['brightspace-dash.webp', 'Canvas-style dashboard with course cards, a To Do sidebar and recent feedback, shown with sample courses', 1200, 750]
};

// One picture per section, so a project's windows don't all repeat its main image. Sections left out fall back to
// the main image (Intro), the live demo (Brightspace Demo) or the link banner (Check It Out). No picture here
// repeats one shown elsewhere in the same project, including the figures in desktopBlocks.
const sectionImages = {
  'Brightspace Canvas Wrapper': {
    2: ['brightspace-connections.webp', 'Connected Sites page linking Gradescope and Ed Discussion courses to Brightspace courses, shown with sample courses', 1200, 750],
    3: ['brightspace-modules.webp', 'Course modules with Gradescope and Ed Discussion items listed alongside Brightspace content, shown with sample courses', 1200, 750],
    4: ['brightspace-whatif.webp', 'Grades page in What-If mode with edited scores and a recalculated total, shown with sample courses', 1200, 750]
  },
  'd31 + Pack Studio': {
    1: ['d31-day-loop.svg', 'Diagram of one d31 day: deal action blocks, spend time, stamina and money, react to events, grow stats, fifteen ticks a day', 720, 400],
    2: ['d31-rules-data.svg', 'Diagram: the Dart engine holds only rules, and a JSON content pack holds the calendar, places, events, items, traits, characters and tuning', 720, 400],
    3: ['d31-engine-flow.svg', 'Diagram: Pack Studio forms write a pack folder of JSON and images, which the engine runs and the Flutter game shows', 720, 400],
    4: ['d31-studio-tiles.svg', 'Pack Studio facts: six colour presets, a Workshop template, saves as you edit, packs checked by the real engine', 720, 400]
  },
  'Beeline': {
    1: ['beeline-review.webp', 'Beeline demo: the changed headline with its pin marked done and an Approve button', 1140, 811]
  },
  'LB3 Android Port': {},
  // Each section of this window is a project, so it shows that project's picture.
  'Currently Working On': {
    1: ['beeline-pin.webp', 'Beeline demo: a note pinned to a headline on a sample website', 1140, 811],
    2: ['lb3-pipeline.svg', 'Diagram: x86 game binaries recompiled to C and built for ARM64 Android', 720, 400],
    3: ['lnreader-glossary.svg', 'Diagram of the LNReader per-novel glossary', 720, 400]
  }
};

const sampleData = 'Sample courses from the extension’s own dev server.';

const desktopBlocks = {
  'Brightspace Canvas Wrapper': [
    // Intro
    [
      ['stats', [['3', 'sites in one view: Brightspace, Gradescope, Ed'], ['0', 'data sent anywhere else'], ['~20', 'users']]],
      ['h', 'What it replaces'],
      ['list', [
        'Course cards with your own nicknames and colours, plus a day-by-day List View you can tick off.',
        'A To Do sidebar (overdue first), Recent Feedback, and a Recent Activity feed of new grades and announcements.',
        'Modules, assignments, quizzes, discussions, grades and a calendar, all laid out the way Canvas does it.',
        'Every other Brightspace page still opens inside the wrapper, with the course menu beside it.'
      ]],
      ['h', 'New in 1.7.0'],
      ['list', [
        'What’s New since you last checked each course, and optional reminders.',
        'Download a whole course as a .zip, or export the calendar as .ics.',
        '“What do I need?” grade targets and semester GPA.',
        'Reorder modules, with better layouts on phones.'
      ]],
      ['tags', ['JavaScript', 'WebExtension', 'Firefox 140+', 'Chrome / Edge 121+', 'MIT']]
    ],
    // Demo: the live frame says it all; just point at the parts worth trying.
    [
      ['list', [
        'CS 25100 \u2192 Grades: type a what-if score and watch the total change. The lowest quiz is dropped.',
        'CS 25100 \u2192 Assignments: Gradescope and Ed work is merged in, with duplicates folded into one item.',
        'Dashboard \u22ee \u2192 Tasks Panel, or press ? for keyboard shortcuts.'
      ]]
    ],
    // Inspiration
    [
      ['p', 'Brightspace holds course content and grades, but many classes also post work on Gradescope or Ed Discussion. That means three sites to check, and the same homework can show up as three separate reminders.'],
      ['img', 'brightspace-gsassign.webp', 'Assignments list with Gradescope work merged in and labelled', 1200, 750, 'Gradescope work merged into a course’s assignments. ' + sampleData],
      ['h', 'How duplicates are folded'],
      ['steps', [
        ['Match names.', '“HW 4” and “Homework Assignment #4” count as the same item.'],
        ['Check dates.', 'Due dates have to fall within a day and a half of each other.'],
        ['Keep one.', 'Brightspace’s copy wins, then Gradescope’s, then Ed’s. The others become small links on it.'],
        ['Override.', 'On Connected Sites, any pair can be linked by hand (Same as …) or kept apart.']
      ]]
    ],
    // Implementation
    [
      ['p', 'Everything runs in the browser with the student’s own sign-in. The extension reads Brightspace’s student API and reshapes the answers into Canvas-style data before any page is drawn.'],
      ['code', 'extension/src/\n  client.js        Brightspace API: versions, paging, throttling, caching\n  data.js          answers -> Canvas-shaped courses, work, grades, modules\n  gradescope.js    optional Gradescope reader\n  ed.js            optional Ed Discussion reader (personal API token)\n  ui-core.js       frame, routing, framed Brightspace pages, overlap folding\n  ui-dashboard.js  dashboard, Tasks Panel, inbox, connected sites\n  ui-course.js     every page inside a course\n  ui-calendar.js   month and agenda views\nextension/background.js   access probe, toolbar badge', 'How the code is split'],
      ['list', [
        'A local dev server fakes Brightspace, Gradescope and Ed, so every page can be built and tested without a real account.',
        'A screenshot script opens about 75 pages in headless Chrome or Edge and fails if any of them doesn’t render.',
        'Instructor text is cleaned before it’s shown. Only formatting, links and images are kept.',
        'It only writes to Brightspace when you press Submit Assignment or Post Reply.'
      ]]
    ],
    // Impact
    [
      ['img', 'brightspace-tasks.webp', 'Dashboard with the weekly Tasks Panel and completion rings per course', 1200, 750, 'The Tasks Panel: a weekly sidebar with a completion ring per course. ' + sampleData],
      ['h', 'Grades that match the gradebook'],
      ['list', [
        'Drop rules are applied, with dropped scores struck through. Locked items say why they can\u2019t be changed.',
        '\u201cCalculate based only on graded assignments\u201d and \u201cCount items marked not counted\u201d match how instructors set up the gradebook.',
        'Gradescope scores fill in where Brightspace hasn\u2019t posted one yet.'
      ]],
      ['img', 'brightspace-calendar.webp', 'Month calendar with assignments and exams coloured by course', 1200, 750, 'Calendar with a checkbox per course and your own To Do items. ' + sampleData]
    ],
    // Check It Out
    [
      ['list', [
        'Light, dark or automatic theme, keyboard shortcuts (press ?), and a search across every course.',
        'Works at phone width too, including Firefox for Android.',
        'Unofficial and not affiliated with D2L or Instructure.'
      ]]
    ]
  ],

  'd31 + Pack Studio': [
    // Intro
    [
      ['stats', [['0', 'lines of game content in the engine'], ['531', 'automated tests'], ['200', 'seeded full runs that must finish'], ['57', 'effect verbs for events']]],
      ['p', 'Change the pack and you change the game. The calendar, places, actions, events, items, traits, characters, colleges and every tuning number are JSON files. Pack Studio is the Android app that edits those files through forms.'],
      ['tags', ['Dart', 'Flutter', 'JSON', 'Android', 'Windows', 'MIT (engine)']]
    ],
    // Demo
    [
      ['h', 'One run, start to finish'],
      ['steps', [
        ['Set up.', 'Pick a mode, a character, up to seven university badges and five traits.'],
        ['Play the day.', 'Each tick deals a weighted hand of action blocks for where you are: study, work, exercise, sleep or a pack’s own actions.'],
        ['Manage.', 'Spend stamina and money, level up, finish study books and chase weekly goals.'],
        ['React.', 'Events branch on dialogue choices, dates, items, traits and earlier switches.'],
        ['Exam day.', 'The final exam, university applications with acceptance odds, results and an ending.']
      ]]
    ],
    // Inspiration
    [
      ['p', 'Korean Student Simulator’s 31-Day Mode has no way to add your own content. d31 rebuilds it as an engine that only knows rules, so a new campaign can be written as data.'],
      ['h', 'Ground rules I kept to'],
      ['list', [
        'All engine code is original.',
        'No text, art, audio or data from the original game is in either repository.',
        'The app icon is drawn by a script from the project’s own palette, not from game art.',
        'Some original rules couldn’t be recovered, so exam scoring and admission odds are fitted approximations.'
      ]]
    ],
    // Implementation
    [
      ['code', 'my-pack/\n  pack.json           name, calendar, subjects, start location\n  rules.json          every tuning number (optional, with defaults)\n  locations.json      places and the actions at each\n  events/events.json  events and their node graphs\n  characters.json     playable characters\n  items.json, traits.json, books.json, mechanics.json, ...\n  images/             the pack’s own art', 'A content pack is just a folder'],
      ['code', '{\n  "id": "workshop",\n  "name": "Workshop example",\n  "calendar": { "startDate": "DATE_2023101600",\n                "endDate": "DATE_2023111600", "ticksPerDay": 15 },\n  "start": { "locationId": 801 },\n  "subjects": ["craft", "design"],\n  "colorScheme": { "preset": "peach" }\n}', 'pack.json from the bundled Workshop example'],
      ['list', [
        'event_engine.dart runs node-graph events. conditions.dart is a recursive condition language over switches, dates, items and traits.',
        'mechanics.json defines trait and character abilities, so special blocks aren’t hard-coded.',
        'A developer panel edits the live run, fires any event, reloads the pack from disk and lists effects the engine didn’t recognise.'
      ]]
    ],
    // Impact
    [
      ['img', 'pack-studio-colors.webp', 'Pack Studio colour scheme settings with the Ocean preset selected', 540, 1200, 'Per-pack colour schemes in Pack Studio. The game uses them for the mode card and interface.'],
      ['h', 'What Pack Studio handles'],
      ['list', [
        'Forms for pack info, locations and their actions, traits, characters, items and books.',
        'An event builder: when and where it happens, then lines, choices and rewards.',
        'New packs start from the Workshop template, with study books for every subject and a ten-level table.',
        'It saves as you edit, then loads the pack with the real engine and says whether it still works.',
        'Six colour presets (Peach, Ocean, Forest, Lavender, Rose, Slate) or custom colours.'
      ]]
    ],
    // Check It Out
    [
      ['code', 'flutter pub get\nflutter test                 # 531 tests, 200 seeded full runs\nflutter run -d windows       # fastest loop\nflutter build apk --profile  # Android', 'Build d31'],
      ['p', 'Pack Studio and the game share a packs folder on Android, so a pack made on the phone shows up in the game after a restart.']
    ]
  ],

  'Beeline': [
    // Intro
    [
      ['tags', ['Rust', 'Tauri', 'JavaScript', 'Chrome extension', 'Windows']]
    ],
    // Demo
    [
      ['steps', [
        ['Pick an element.', 'Press Alt + Shift + C on your local site, then select the part you want to change.'],
        ['Queue a note.', 'Describe the change and press Enter. Pins stay on your computer until you send them.'],
        ['Send and review.', 'Follow the bee to see where your agent is working, then review each change on the page.']
      ]]
    ],
    // Inspiration
    [
      ['p', 'I first made a small note tool for a web app I was building. Beeline turns that idea into an app that works on any site served from your own computer.']
    ],
    // Implementation
    [
      ['list', [
        'The extension works on pages served at localhost or 127.0.0.1, whatever framework they use.',
        'You start a session by telling your agent to watch Beeline. It then waits until you send your pins.'
      ]]
    ],
    // Impact
    [
      ['h', 'In the free preview'],
      ['list', [
        'Unlimited pins on your local sites.',
        'Linked elements, for a change that involves two parts of a page.',
        'Undo warns you if you have edited a file since your agent changed it.'
      ]]
    ],
    // Check It Out
    []
  ],

  'LB3 Android Port': [
    // Intro
    [
      ['stats', [['104,291', 'functions lifted to C'], ['353', 'C11 files'], ['0', 'unhandled opcodes']]],
      ['tags', ['Python', 'C', 'C++', 'Android NDK', 'Vulkan', 'MIT']]
    ],
    // Demo
    [
      ['code', 'pip install capstone pefile\npython recomp32/run_lift.py --bins game_bins --out generated\ncd android\n./gradlew assemblePerfDebug', 'Build from your own copy']
    ],
    // Inspiration
    [
      ['p', 'Credit to Toby for pioneering this approach in LBM_Android. No game executables or assets are included.']
    ],
    // Implementation
    [
      ['list', [
        'recomp32: x86-32 static recompiler built on Capstone and pefile.',
        'vm: guest memory, PE loader, indirect calls and ARM64 NEON overrides.',
        'win32: files, threads, audio and input replacements.',
        'gfx: Direct3D 9 calls bridged to dxvk-native over Vulkan.'
      ]]
    ],
    // Impact
    [
      ['list', ['Touch gamepad that hides when a controller connects.', 'Bundled Mesa Turnip driver option for Adreno GPUs.', 'Tests cover x86 instruction behaviour and ARM64 cross-compiles.']]
    ],
    // Check It Out
    [
      ['p', 'Unofficial and not affiliated with the game’s publisher or developer.']
    ]
  ],

  'Currently Working On': [
    // This Site
    [
      ['stats', [['5', 'desktop themes'], ['6', 'swappable windows'], ['1', 'Krillion-style mobile dive']]],
      ['list', ['Forest, Space, Mountains, Postmodern and Snowdrift scenery, each drawn as shaded ASCII on one canvas.', 'Mobile opens with a “Name a CS Student” dive, inspired by krillion.io with the creator’s permission.', 'Next: more demos.']]
    ],
    // Beeline
    [
      ['list', ['Working: pins, batches, review on the page and undo.', 'Now: getting the private preview ready for testers.']]
    ],
    // LB3 Port
    [
      ['list', ['Public repository with the recompiler, runtime and Android project.', 'Bring your own copy of the game.']]
    ],
    // LNReader
    [
      ['list', ['Merged: tap the Browse tab again to open Global Search (#2388).', 'In review: a per-novel glossary for fixing translated names and terms (#2389).']]
    ],
    // Reading
    [],
    // Brightspace
    [
      ['list', ['Working: dashboard, courses, grades, calendar, Gradescope and Ed.', 'Next: faster pages, saved what-if changes and a notice when a final grade is posted.']]
    ]
  ]
};

// The Resume window reuses the structured background written for mobile.
if (typeof mobileBackground !== 'undefined') {
  const bg = mobileBackground;
  desktopBlocks.Resume = [
    bg.skills.flatMap(group => [['h', group.name], ['p', group.description], ['tags', group.tools]]),
    bg.experience.flatMap(job => [['h', job.role + ' · ' + job.org + ' · ' + job.dates], ['list', job.bullets]]),
    [['list', bg.education.map(entry => entry.school + ': ' + entry.qualification + ' (' + entry.note + ')')]],
    [['stats', [['4', 'featured projects in this grid']]]],
    [['stats', [['200+', 'students tutored'], ['Pre-K', 'to trigonometry']]]],
    []
  ];
}
