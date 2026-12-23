// Single source of truth for portfolio content.
// Core profile facts are sourced from info.md.
// Showcase projects, contact links, dates, and CV below use realistic demo/mock data
// so the portfolio renders completely — replace them with your real details anytime.

export const siteData = {
  name: 'Rohit Neupane',
  age: 17,
  location: 'Lamki, Kailali, Nepal',
  role: 'Student developer & intern at Niijo Tech Pvt. Ltd.',
  year: 2026,

  hero: {
    headline: 'Student developer building for the web.',
    supporting:
      "I'm Rohit Neupane, a 17-year-old student developer from Lamki, Kailali, Nepal and an intern at Niijo Tech Pvt. Ltd. I work with Python, JavaScript, and Linux, and I'm currently learning Rust.",
    primaryCta: 'View my work',
    secondaryCta: 'Email me',
  },

  cv: {
    // Showcase demo link — replace with '/rohit-neupane-cv.pdf' inside public/
    href: '#contact',
    label: 'CV',
  },

  contact: {
    heading: 'Get in touch',
    invitation:
      "I'm open to connecting with developers, mentors, and teams working on practical software and web projects.",
    // Demo showcase contact info — replace with your real email and profiles
    email: 'rohit.neupane.dev@example.com',
    githubUrl: 'https://github.com/rohitneupane-dev',
    githubLabel: 'github.com/rohitneupane-dev',
    linkedinUrl: 'https://linkedin.com/in/rohitneupane-dev',
    linkedinLabel: 'linkedin.com/in/rohitneupane-dev',
  },

  about: {
    heading: 'About',
    paragraphs: [
      "I'm Rohit Neupane, a 17-year-old student and aspiring software developer from Lamki, Kailali, Nepal.",
      "I'm currently studying at Nobel Academy, Bauniya, while working as an intern at Niijo Tech Pvt. Ltd.",
      'I work with Python and web technologies, use Linux as my primary operating system, and am currently learning Rust. I enjoy experimenting with AI-assisted coding workflows while building strong fundamentals through independent practice.',
    ],
    philosophy: 'Learn continuously. Build practically. Understand deeply.',
    photo: '/images/about-workspace.jpg',
    photoAlt: 'Minimal daylight Linux developer workspace with laptop, terminal editor, and notebook',
  },

  // Icon-only Skills section — rendered using official multi-color brand SVGs (no visible text, no borders)
  skillsSection: {
    heading: 'Skills',
    note: 'Core languages, web technologies, and tools I work with and learn every day.',
  },

  experienceAndEducation: [
    {
      id: 'niijo-tech',
      type: 'Experience',
      dateRange: '2026 – Present',
      role: 'Intern',
      organization: 'Niijo Tech Pvt. Ltd.',
      location: 'Nepal',
      status: 'Currently working',
      description:
        'Gaining practical exposure to real-world technology environments, improving development skills, and learning software development workflows through hands-on experience.',
    },
    {
      id: 'nobel-academy',
      type: 'Education',
      dateRange: '2024 – Present',
      role: 'Student',
      organization: 'Nobel Academy',
      location: 'Bauniya, Kailali, Nepal',
      status: 'Currently studying',
      description:
        'Pursuing formal studies while independently developing programming and technical knowledge.',
    },
  ],
};

// Demo showcase projects tailored to Rohit's actual skills (Rust learning, JS/HTML/CSS, Python, Linux).
// Replace with your real shipped projects, links, and screenshots anytime.
export const projects = [
  {
    slug: 'syspulse-cli',
    index: '01',
    isDemo: true,
    title: 'SysPulse CLI',
    summary:
      'A lightweight Linux terminal system monitor built while learning Rust to inspect CPU, memory, and disk activity with minimal overhead.',
    problem:
      'Heavy graphical monitors slow down older laptops and feel clumsy during terminal-first Linux workflows.',
    role: 'Solo developer — architecture, CLI UI, and Linux /proc parser',
    tools: ['Rust', 'Linux CLI', 'Cargo', 'TUI'],
    result:
      'Starts in under 20 ms, uses under 6 MB of RAM, and presents live CPU, memory, and process metrics in one clean screen.',
    timeframe: 'Demo showcase · 2026',
    liveUrl: 'https://github.com/rohitneupane-dev/syspulse-cli',
    codeUrl: 'https://github.com/rohitneupane-dev/syspulse-cli',
    screenshot: '/projects/syspulse-cli.jpg',
    screenshotAlt:
      'SysPulse CLI running inside a minimal dark Linux terminal showing CPU core bars, memory usage, disk I/O, and active processes',
    caseStudy: {
      overview:
        'SysPulse CLI is a terminal-based system monitor created as a hands-on project to learn Rust ownership, file I/O, and safe parsing on Linux without relying on heavy runtime dependencies.',
      problem:
        'When coding exclusively inside the terminal on Linux, switching out to a graphical system monitor breaks focus and consumes extra memory. Existing CLI tools are powerful, but often cluttered with flags and dense output when you just want a calm glance at core usage.',
      constraints: [
        'Keep memory footprint minimal by reading directly from Linux /proc files.',
        'Avoid external bloated GUI toolkits and keep the binary single-file and portable.',
        'Maintain clear, legible layout in standard 80-column and wide terminal windows.',
      ],
      process: [
        'Read Linux /proc/stat, /proc/meminfo, and /proc/diskstats formats to calculate rolling CPU and memory deltas.',
        'Structured small, testable Rust modules for metric sampling, formatting, and terminal rendering.',
        'Built a keyboard-driven refresh loop with configurable polling intervals and clean exit handling.',
        'Refined color contrast and spacing so critical resource spikes stand out quietly.',
      ],
      keyDecisions: [
        'Chose pure Rust sampling over shelling out to top or ps so updates stay fast and predictable.',
        'Separated data collection from display formatting to make future JSON export straightforward.',
        'Kept visual chrome restrained with calm bar characters instead of noisy multi-color widgets.',
      ],
      result:
        'Produced a responsive terminal utility that launches in under 20 ms, idles under 6 MB RAM, and helped solidify core Rust concepts like Result error handling, structs, and iterators.',
      improvements: [
        'Add cross-distro battery and thermal sensor readings via /sys/class.',
        'Include an optional mouse-free process search and filter bar.',
        'Publish prebuilt Linux binary releases with automated tests.',
      ],
    },
  },
  {
    slug: 'studyflow-notes',
    index: '02',
    isDemo: true,
    title: 'StudyFlow Notes',
    summary:
      'A calm, offline-first web app built with HTML, CSS, and JavaScript for organizing class notes, code snippets, and revision checklists.',
    problem:
      'Switching between scattered text files and ad-heavy note tools made daily revision slower and harder to keep organized.',
    role: 'Designer & frontend developer — layout, state, and local storage',
    tools: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    result:
      'Instant keyboard navigation, zero page reloads, and complete offline note persistence in the browser with no backend required.',
    timeframe: 'Demo showcase · 2026',
    liveUrl: 'https://studyflow-notes.example.com',
    codeUrl: 'https://github.com/rohitneupane-dev/studyflow-notes',
    screenshot: '/projects/studyflow-notes.jpg',
    screenshotAlt:
      'StudyFlow Notes web application showing subject folders on the left and clean markdown study notes with a checklist on the right',
    caseStudy: {
      overview:
        'StudyFlow Notes is a distraction-free browser workspace built for students who want structured subject folders, readable markdown-style notes, and checklists that work instantly even without an internet connection.',
      problem:
        'Many cloud note apps require accounts, sync delays, or heavy interfaces just to jot down lecture summaries and revision tasks. Plain text files work offline, but lose clean hierarchy and quick scanning.',
      constraints: [
        'Build with vanilla HTML, CSS, and JavaScript to strengthen core web fundamentals.',
        'Ensure everything loads quickly on modest hardware and works reliably offline.',
        'Keep reading width constrained for comfortable long-form study sessions.',
      ],
      process: [
        'Mapped out the core workflow: folder sidebar, focused note editor, live preview, and quick revision checklist.',
        'Implemented deterministic state updates backed by browser localStorage with JSON export/import.',
        'Added keyboard shortcuts for creating notes, switching folders, and toggling edit/read mode.',
        'Polished typography, line height, and responsive layout down to narrow mobile viewports.',
      ],
      keyDecisions: [
        'Skipped heavy frontend frameworks to master DOM state management and accessibility directly.',
        'Used clean editorial spacing and neutral surfaces so study content stays the visual focus.',
        'Added one-click markdown export so notes are never locked inside the browser.',
      ],
      result:
        'Delivered a snappy, clutter-free study app that opens immediately, persists notes locally across sessions, and demonstrates clean semantic HTML and modern CSS layout patterns.',
      improvements: [
        'Add instant fuzzy search across titles, headings, and tags.',
        'Support optional IndexedDB storage for larger note collections.',
        'Implement a print stylesheet for exporting clean revision sheets as PDF.',
      ],
    },
  },
  {
    slug: 'pytidy-scripts',
    index: '03',
    isDemo: true,
    title: 'PyTidy Scripts',
    summary:
      'A practical suite of Python command-line utilities for sorting downloads, batch-renaming files, and keeping a Linux workspace organized.',
    problem:
      'Downloads and project folders quickly filled up with screenshots, PDFs, and duplicate scripts that took time to sort manually.',
    role: 'Solo developer — script design, dry-run safety, and CLI docs',
    tools: ['Python', 'pathlib', 'argparse', 'Linux'],
    result:
      'Automates weekly folder cleanup in seconds with preview-first dry runs that prevent accidental overwrites or deleted files.',
    timeframe: 'Demo showcase · 2025',
    liveUrl: 'https://github.com/rohitneupane-dev/pytidy-scripts',
    codeUrl: 'https://github.com/rohitneupane-dev/pytidy-scripts',
    screenshot: '/projects/pytidy-scripts.jpg',
    screenshotAlt:
      'Code editor displaying a clean Python script beside a terminal running pytidy --dry-run showing organized folder output with checkmarks',
    caseStudy: {
      overview:
        'PyTidy Scripts is a small, dependable collection of Python automation tools written using the standard library to handle repetitive file management tasks on Linux safely and predictably.',
      problem:
        'Manually renaming batches of screenshots, grouping PDFs, and tidying temporary files breaks development momentum. Quick one-off shell scripts are easy to get wrong and risk overwriting files.',
      constraints: [
        'Use only Python standard library modules (pathlib, shutil, argparse) for zero setup friction.',
        'Default to safe preview mode (--dry-run) before touching any file on disk.',
        'Handle duplicate filenames and hidden dotfiles gracefully.',
      ],
      process: [
        'Cataloged the three most frequent cleanup chores: extension sorting, date-based renaming, and empty-folder pruning.',
        'Built reusable helper functions for conflict-free target paths and structured terminal summaries.',
        'Tested edge cases against nested directories, spaces in filenames, and read-only permissions.',
        'Documented clear CLI flags and cron usage examples inside a concise README.',
      ],
      keyDecisions: [
        'Required explicit --apply flag before moving files so accidental runs stay harmless.',
        'Structured summaries cleanly with per-category counts instead of dumping noisy line-by-line logs.',
        'Relied on pathlib instead of string concatenation for reliable, readable path handling.',
      ],
      result:
        'Turned tedious weekly cleanup into a single safe command and built confidence writing clean, modular Python CLI tooling with zero external dependencies.',
      improvements: [
        'Add a TOML config file for custom folder rules per user.',
        'Support undo logs so applied batches can be reverted with one command.',
        'Package with pyproject.toml for easy installation via pipx.',
      ],
    },
  },
];
