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
    4: ['d31-studio-tiles.svg', 'Pack Studio facts: six color presets, a Workshop template, saves as you edit, packs checked by the real engine', 720, 400]
  },
  'Beeline': {
    1: ['beeline-review.webp', 'Beeline demo: the changed headline with its pin marked done and an Approve button', 1140, 811]
  },
  'LB3 Android Port': {},
  // Nothing in this window repeats a project that has its own window.
  'Currently Working On': {
    1: ['lnreader-glossary.svg', 'Diagram of the LNReader per-novel glossary', 720, 330],
    2: ['google-home.webp', 'Better Google Home on a smart display: weather, calendar, to-do and news cards', 1280, 800]
  }
};

const sampleData = 'Sample courses from the extension’s own dev server.';

// Beeline and Brightspace get the most detail, then LB3, then d31.
const desktopBlocks = {
  'Brightspace Canvas Wrapper': [
    // Intro
    [
      ['stats', [['~20', 'people using it'], ['2', 'stores: Chrome Web Store and Firefox Add-ons'], ['3', 'sites in one view: Brightspace, Gradescope, Ed'], ['0', 'data sent anywhere else']]],
      ['h', 'What it replaces'],
      ['list', [
        'Course cards with your own nicknames and colors, plus a day-by-day List View you can tick off.',
        'A To Do sidebar (overdue first), Recent Feedback, and a Recent Activity feed of new grades and announcements.',
        'Modules, assignments, quizzes, discussions, grades and a calendar, all laid out the way Canvas does it.',
        'Every other Brightspace page still opens inside the wrapper, with the course menu beside it.'
      ]],
      ['h', 'New in 1.7.0'],
      ['list', [
        'What’s New since you last checked each course, and optional reminders.',
        'Course downloads as a .zip, and calendar export as .ics.',
        '“What do I need?” grade targets and semester GPA.',
        'Reorder modules, with better layouts on phones.'
      ]],
      ['h', 'Next'],
      ['p', 'Faster pages, saved what-if changes and a notice when a final grade is posted.'],
      ['tags', ['JavaScript', 'WebExtension', 'Firefox 140+', 'Chrome / Edge 121+', 'MIT']]
    ],
    // Demo: the live frame says it all; just point at the parts worth trying.
    [
      ['list', [
        'CS 25100 \u2192 Grades: type a what-if score and watch the total change. The lowest quiz is dropped.',
        'CS 25100 \u2192 Assignments: Gradescope and Ed work is merged in, with duplicates merged into one item.',
        'Dashboard \u22ee \u2192 Tasks Panel, or press ? for keyboard shortcuts.'
      ]]
    ],
    // Inspiration
    [
      ['img', 'brightspace-gsassign.webp', 'Assignments list with Gradescope work merged in and labelled', 1200, 750, 'Gradescope work merged into a course’s assignments. ' + sampleData],
      ['h', 'How duplicates are merged'],
      ['steps', [
        ['Match names.', '“HW 4” and “Homework Assignment #4” count as the same item.'],
        ['Check dates.', 'Due dates have to fall within a day and a half of each other.'],
        ['Keep one.', 'The list keeps Brightspace’s copy first, then Gradescope’s, then Ed’s. The others become small links on it.'],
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
        '“Calculate based only on graded assignments” and “Count items marked not counted” match how instructors set up the gradebook.',
        'Gradescope scores fill in where Brightspace hasn\u2019t posted one yet.'
      ]],
      ['img', 'brightspace-calendar.webp', 'Month calendar with assignments and exams colored by course', 1200, 750, 'Calendar with a checkbox per course and your own To Do items. ' + sampleData]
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
      ['stats', [['531', 'automated tests'], ['200', 'seeded full runs that must finish']]],
      ['tags', ['Dart', 'Flutter', 'JSON', 'Android', 'Windows']]
    ],
    // Demo
    [
      ['p', 'Pick a character and traits, play through the days, then sit the final exam and see which universities accept you.']
    ],
    // Inspiration
    [
      ['p', 'All engine code is original, and neither repository contains text, art or audio from the original game.']
    ],
    // Implementation
    [
      ['p', 'Pack Studio saves as you edit, then loads the pack with the real engine to check that it still works.']
    ],
    // Impact
    [],
    // Check It Out
    []
  ],

  'Beeline': [
    // Intro
    [
      ['stats', [['0', 'lines of code to add to your site'], ['2', 'agents supported: Claude Code and Codex'], ['1', 'shortcut to pin: Alt + Shift + C']]],
      ['h', 'What it does'],
      ['list', [
        'Pins a note to the exact element you mean: a headline, a button, a card.',
        'Holds your notes in a queue, so you can go through a whole page before your agent starts.',
        'Shows which pin your agent is working on. A small bee flies to it.',
        'Asks you to review each change on the page, next to the note that asked for it.',
        'Restores the files from the last batch if you don’t like the result.'
      ]],
      ['h', 'Who it’s for'],
      ['p', 'Anyone building a site with a coding agent. It suits the small visual fixes that are easy to see and slow to describe: spacing, wording, colors, a button in the wrong place.'],
      ['h', 'Next'],
      ['p', 'Getting the private preview ready for testers, then a public download.'],
      ['tags', ['Rust', 'Tauri', 'JavaScript', 'Chrome extension', 'Windows']]
    ],
    // Demo
    [
      ['h', 'One change, start to finish'],
      ['steps', [
        ['Pick an element.', 'Press Alt + Shift + C on your local site, then select the part you want to change.'],
        ['Queue a note.', 'Describe the change and press Enter. Add as many pins as you like. They stay on your computer until you send them.'],
        ['Send.', 'Open the bee’s panel and send your pins, or double-click the bee.'],
        ['Follow along.', 'The bee moves to the element your agent is working on.'],
        ['Review.', 'Approve each change on the page, or undo the batch.']
      ]],
      ['p', 'The demo on the Beeline site uses a prewritten note and change. It doesn’t run an agent or touch your files, and Replay resets it.']
    ],
    // Inspiration
    [
      ['p', 'I first made a small note tool for a web app I was building. Beeline turns that idea into an app that works on any site served from your own computer.'],
      ['h', 'The same request, two ways'],
      ['list', [
        'In a chat: “On the pricing page, the second View trail button, the one under the photo, not the one in the header. Make it match the others.”',
        'With a pin: click the button and type “match the others”.'
      ]],
      ['p', 'Review has the same problem in reverse. After an agent changes six things, you have to find all six. Beeline keeps each result on the element you pinned.']
    ],
    // Implementation
    [
      ['h', 'The parts'],
      ['steps', [
        ['Chrome extension.', 'Draws the pins and the bee over your page. It works on pages served at localhost or 127.0.0.1, whatever framework they use.'],
        ['Desktop app.', 'Built with Rust and Tauri. It holds the queue, passes each batch to your agent and keeps what it needs to undo it.'],
        ['Your agent.', 'Claude Code or Codex, running in your project folder with the access it already has.']
      ]],
      ['h', 'How a session works'],
      ['list', [
        'You run a setup command once, or paste a prompt into your agent.',
        'Each session, you tell the agent to watch Beeline. It waits until you send your pins.',
        'The agent reports on each pin as it goes, so the page can show what is done and what is still waiting.'
      ]]
    ],
    // Impact
    [
      ['h', 'In the free preview'],
      ['list', [
        'Unlimited pins on your local sites.',
        'Batch sending, so one trip to the agent covers a whole page of notes.',
        'Linked elements, for a change that involves two parts of a page.',
        'Undo for the last batch. If you have edited one of those files since, Beeline warns you before restoring it.'
      ]],
      ['h', 'What stays the same'],
      ['p', 'You keep your own agent, editor and framework. Beeline needs no account, and there is nothing to remove from your site before you ship it.']
    ],
    // Check It Out
    [
      ['h', 'What you need to run it'],
      ['list', [
        'A Windows computer with Chrome.',
        'A local copy of your site.',
        'Claude Code or Codex, with access to the project folder.'
      ]],
      ['p', 'The Chrome extension isn’t in the Chrome Web Store yet, so you load it by hand from a folder the installer includes.']
    ]
  ],

  'LB3 Android Port': [
    // Intro
    [
      ['stats', [['104,291', 'functions lifted to C'], ['353', 'C11 files'], ['0', 'unhandled opcodes']]],
      ['p', 'It runs on ARM64 phones with Android 9 or newer and Vulkan 1.1. No game executables or assets are included.'],
      ['tags', ['Python', 'C', 'C++', 'Android NDK', 'Vulkan', 'MIT']]
    ],
    // Demo
    [
      ['code', 'pip install capstone pefile\npython recomp32/run_lift.py --bins game_bins --out generated\ncd android\n./gradlew assemblePerfDebug', 'Build from your own copy'],
      ['p', 'The first launch compiles shaders into a cache, so later launches start faster.']
    ],
    // Inspiration
    [
      ['p', 'Credit to Toby for pioneering this approach in LBM_Android. All the recompiler, VM, audio and graphics bridge code here was written from scratch.']
    ],
    // Implementation
    [
      ['list', [
        'recomp32: x86-32 static recompiler built on Capstone and pefile.',
        'vm: guest memory, PE loader, indirect calls and 62 functions replaced with native ARM64 versions.',
        'win32: files, threads, audio and input replacements.',
        'gfx: Direct3D 9 calls bridged to dxvk-native over Vulkan.'
      ]]
    ],
    // Impact
    [
      ['list', ['Touch gamepad that hides when a controller connects.', 'Bundled Mesa Turnip driver option for Adreno GPUs.', 'FPS counter and touch overlay opacity you can change while playing.', 'Tests cover x86 instruction behavior and ARM64 cross-compiles.']]
    ],
    // Check It Out
    [
      ['p', 'Unofficial and not affiliated with the game’s publisher or developer.']
    ]
  ],

  'Currently Working On': [
    // LNReader
    [
      ['p', 'The change is pull request #2388, merged on December 12, 2026.']
    ],
    // Glossary
    [
      ['p', 'Machine-translated novels often spell the same name several ways. The glossary lets readers set the right term once for each novel. It is pull request #2389.']
    ],
    // Google Home
    [
      ['list', [
        'Home screen with weather, calendar, to-do and news cards.',
        'Timers, alarms, spoken reminders and a morning briefing.',
        'Step-by-step recipes, and voice questions with web search.',
        'Timers, lists, weather and basic voice keep working if Home Assistant goes down.'
      ]],
      ['p', 'Next: publishing the voice triggers for YouTube, music, weather and calendar.']
    ],
    // This Site
    [
      ['code', '+---+ +---+ +---+\n| 1 | | 2 | | 3 |\n+---+ +---+ +---+\n| 4 | | 5 | | 6 |\n+---+ +---+ +---+', 'Six windows, five themes']
    ],
    // Reading
    [],
    // Links
    []
  ]
};

// The Resume window reuses the structured background written for mobile. Its other sections are complete in projects.js.
if (typeof mobileBackground !== 'undefined') {
  const bg = mobileBackground;
  desktopBlocks.Resume = [
    bg.skills.flatMap(group => [['h', group.name], ['p', group.description], ['tags', group.tools]]),
    bg.experience.filter(job => !/Tutor/.test(job.role)).flatMap(job => [['list', job.bullets]]),
    [],
    [
      ['h', 'Beeline'],
      ['p', 'You pin notes on your local site, Claude Code or Codex makes the changes, and you review each one on the page. I built the Chrome extension and the Windows desktop app.'],
      ['img', 'beeline-review.webp', 'Beeline demo: the changed headline with its pin marked done and an Approve button', 1140, 811, 'Reviewing a finished change in the Beeline demo.'],
      ['h', 'Brightspace Canvas Wrapper'],
      ['p', 'About 20 people use it. It puts Brightspace, Gradescope and Ed Discussion in one Canvas-style dashboard, merges duplicate assignments and works out what-if grades. It is published on the Chrome Web Store and Firefox Add-ons.']
    ],
    [],
    []
  ];
}
