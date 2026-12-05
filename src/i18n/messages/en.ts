/** UI strings (English). The owner's own page copy lives in src/data (legacy content) — this file holds interface text only. */
export const en = {
  meta: {
    siteName: 'Imran Ahmed',
    title: 'Imran Ahmed — Web Developer',
    description: 'Imran Ahmed — independent web developer working with TypeScript, React and Next.js. Ten live projects (PWAs, Quran apps, web tools), case studies and a blog.',
    projects: 'Projects',
    blog: 'Blog',
    about: 'About',
    services: 'Web development services',
    servicesDescription: 'Web development services by Imran Ahmed: modern websites, React and Next.js applications, responsive UI, website optimization, interactive web tools and Python scripts.',
    privacy: 'Privacy',
    notFound: 'Page not found'
  },
  a11y: { skip: 'Skip to content', close: 'Close', menu: 'Menu', primaryNav: 'Primary navigation', footerNav: 'Footer navigation', external: '(opens in a new tab)', loading: 'Loading', breadcrumb: 'Breadcrumb' },
  nav: { home: 'Home', projects: 'Projects', services: 'Services', blog: 'Blog', about: 'About', contact: 'Contact' },
  controls: {
    language: 'Switch language',
    switchTo: 'বাং',
    theme: 'Theme',
    chooseTheme: 'Choose a theme',
    motionPause: 'Pause nature motion',
    motionPlay: 'Play nature motion',
    search: 'Search',
    searchTitle: 'Search (Ctrl K)'
  },
  themes: {
    obsidian: { name: 'Obsidian Circuit', blurb: 'Charcoal with electric cyan' },
    aurora: { name: 'Aurora Matrix', blurb: 'Midnight violet and blue' },
    arctic: { name: 'Arctic Studio', blurb: 'Light, graphite and blue' },
    terminal: { name: 'Terminal Forge', blurb: 'Graphite with acid lime' },
    ember: { name: 'Ember Creative', blurb: 'Warm dark with amber' }
  },
  intro: { label: 'Loading the portfolio' },
  hero: {
    roles: ['Independent web developer', 'Builder of PWAs', 'Browser-based tools'],
    roleLabel: 'Focus',
    available: 'Open to new projects',
    busy: 'Fully booked right now',
    social: 'Find me online'
  },
  projects: {
    title: 'Projects',
    intro: 'Ten live web projects. Open one for its case study, or go straight to the live site.',
    featured: 'Featured',
    featuredBadge: 'Featured',
    viewAll: 'See all projects',
    filters: 'Filter by category',
    allCategories: 'All',
    technology: 'Technology',
    anyTech: 'Any',
    search: 'Search projects',
    searchPlaceholder: 'Search by name or category',
    count: '{n} projects shown',
    empty: 'No project matches. Try another word or filter.',
    caseStudy: 'Case study',
    liveSite: 'Live site',
    visit: 'Visit {name}',
    overview: 'Overview',
    objectives: 'Objectives',
    features: 'Key features',
    technologies: 'Technology stack',
    process: 'How it was built',
    challenges: 'Challenges and solutions',
    challenge: 'Challenge',
    solution: 'Solution',
    gallery: 'Screenshots',
    related: 'More projects',
    back: 'All projects',
    category: 'Category',
    noExtra: 'The detailed write-up for this project has not been published yet.'
  },
  about: { title: 'About', skills: 'Skills and tools' },
  services: {
    hero: {
      eyebrow: 'What I can build for you',
      title: 'Building modern digital experiences with powerful technologies.',
      lead: 'I’m Imran Ahmed, a web developer. I build fast, responsive websites and web applications with TypeScript, React and Next.js, and write Python tools when a project needs automation.',
      primary: 'Let’s Work Together',
      secondary: 'Explore My Projects',
      stageLabel: 'Technologies I work with'
    },
    offer: {
      title: 'Services I can provide',
      intro: 'From a clean first website to a full web application, here is where I can help.',
      keyLabel: 'What you get',
      items: [
        {
          title: 'Modern website development',
          text: 'Modern, responsive and professional websites with a clean structure and an excellent user experience.',
          points: ['Clear page structure and navigation', 'Layouts that adapt to every screen', 'Pages built with speed and search in mind']
        },
        {
          title: 'React development',
          text: 'Reusable, interactive, component-based front ends built with React.',
          points: ['Component-based architecture', 'Interactive interfaces with clear state handling', 'Readable code that is easy to extend']
        },
        {
          title: 'Next.js development',
          text: 'Modern Next.js websites and web applications with a performance-conscious architecture.',
          points: ['App Router, layouts and routing', 'Server and client rendering where each fits', 'SEO metadata and multilingual routes']
        },
        {
          title: 'Frontend development',
          text: 'Clean, responsive, accessible and polished interfaces using HTML, CSS, JavaScript and TypeScript.',
          points: ['Semantic, accessible markup', 'Typed, maintainable code with TypeScript', 'Consistent styling and theming']
        },
        {
          title: 'UI implementation & responsive design',
          text: 'Design concepts turned into polished, working interfaces for desktop, tablet and mobile.',
          points: ['Faithful implementation of your design', 'Fluid layouts across breakpoints', 'Careful typography, spacing and states']
        },
        {
          title: 'Website optimization',
          text: 'Better loading performance, responsiveness and maintainability for sites that need a boost.',
          points: ['Performance review and improvements', 'Cleaner code that is easier to maintain', 'A smoother experience on mobile devices']
        },
        {
          title: 'Interactive web experiences',
          text: 'Modern interactive experiences, practical web tools and browser-based applications.',
          points: ['Tools that run right in the browser', 'Progressive web app features where they help', 'Purposeful, smooth animation']
        },
        {
          title: 'Python development',
          text: 'Python scripts, utilities and automation for tasks that are better handled by code.',
          points: ['Scripts for repetitive tasks', 'Small, focused utilities', 'Readable, well-structured code']
        }
      ]
    },
    stack: {
      title: 'Technology stack',
      intro: 'The tools I use day to day, grouped by what they do.',
      groups: { languages: 'Programming languages', fundamentals: 'Web fundamentals', frameworks: 'Frameworks & libraries', tools: 'Build tools' },
      supporting: 'Also in my toolbox'
    },
    workflow: {
      title: 'How I approach a project',
      intro: 'A simple, repeatable process that keeps the work clear from the first message to the final delivery.',
      steps: [
        { title: 'Discovery & requirements', text: 'Understanding your goals, your audience and what the project needs to achieve.' },
        { title: 'Planning & structure', text: 'Defining the pages, features and technical approach before any code is written.' },
        { title: 'Design & development', text: 'Building the interface and its functionality with clean, maintainable code.' },
        { title: 'Testing & optimization', text: 'Checking every screen size and interaction, then improving speed and details.' },
        { title: 'Final delivery', text: 'Handing over finished work that is ready to use and easy to build on.' }
      ]
    },
    work: {
      title: 'Selected work',
      intro: 'A few projects from my portfolio. Open any of them to read its case study.'
    },
    together: {
      title: 'Working together',
      intro: 'Starting a project is straightforward. This is how it usually goes.',
      steps: [
        { title: 'Discuss the requirements', text: 'Tell me what you want to build and who it is for. We talk through goals, content and requirements.' },
        { title: 'Define the scope', text: 'We agree on what will be built, the key pages or features, and the technologies that fit.' },
        { title: 'Develop the solution', text: 'I build the project step by step, keeping the code clean and the interface responsive.' },
        { title: 'Review and deliver', text: 'You review the result, I make the final adjustments, and the finished work is delivered.' }
      ]
    },
    faq: {
      title: 'Frequently asked questions',
      intro: 'Short answers to what people usually ask first.',
      items: [
        {
          q: 'What types of websites do you develop?',
          a: 'Portfolio and business websites, landing pages, content and blog sites, web applications, PWAs and browser-based tools. My own projects include a Quran app, a web code editor, a foundation website and an exam platform.'
        },
        {
          q: 'Which technologies do you work with?',
          a: 'TypeScript, JavaScript, HTML and CSS, with React and Next.js for applications and Vite as a development and build tool. I also use Python for scripts and automation, and Firebase when a project needs authentication or a database.'
        },
        {
          q: 'Can you develop responsive websites?',
          a: 'Yes. Every interface I build is designed to work on desktop, tablet and mobile screens, with attention to layout, readable typography and comfortable touch targets.'
        },
        {
          q: 'Can you work on existing websites?',
          a: 'Yes. I can improve the design, fix issues, optimize performance or add features. I start by reviewing the current code and structure so that changes fit what is already there. If a site uses a stack I don’t work with, I will say so honestly.'
        },
        {
          q: 'How can I start a project?',
          a: 'Send me a short message through the contact section describing what you need. We will talk through the requirements and scope, and agree on how to proceed.'
        },
        {
          q: 'How can I contact you?',
          a: 'Use the contact form or the email address in the contact section. My social profiles are listed there too.'
        }
      ]
    },
    cta: {
      title: 'Have a project in mind? Let’s build something great.',
      text: 'Tell me about your idea. You will get a reply by email.',
      email: 'Send an email',
      contact: 'Open the contact section',
      projects: 'See my projects'
    }
  },
  blog: {
    title: 'Blog',
    intro: 'Notes from building for the web.',
    latest: 'Latest articles',
    featured: 'Featured',
    empty: 'No articles yet',
    emptyHint: 'The first article is on its way. Check back soon.',
    readTime: '{n} min read',
    search: 'Search articles',
    searchPlaceholder: 'Search articles',
    allCategories: 'All categories',
    tags: 'Filter by tag',
    allTags: 'All',
    noResults: 'No article matches your search.',
    categoryHeading: 'Category: {name}',
    published: 'Published',
    updated: 'Updated',
    share: 'Share',
    copyLink: 'Copy link',
    copied: 'Link copied',
    toc: 'On this page',
    related: 'Keep reading',
    back: 'All articles',
    fallback: 'This article has not been translated yet. You are reading the {lang} version.',
    progress: 'Reading progress',
    views: '{n} views',
    pagination: 'Article pages',
    prev: 'Previous page',
    next: 'Next page',
    page: 'Page {n}',
    showing: 'Showing {from}–{to} of {total} articles',
    langName: 'English'
  },
  contact: {
    formTitle: 'Send a message',
    name: 'Your name',
    email: 'Email address',
    subject: 'Subject',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    success: 'Message sent. Thank you — you will get a reply by email.',
    error: 'The message could not be sent. Please try again, or write to the email address above.',
    wait: 'Please wait a moment before sending another message.',
    errors: {
      name: 'Enter your name (2–80 characters).',
      email: 'Enter a valid email address.',
      subject: 'Enter a subject (3–120 characters).',
      message: 'Write a message (10–4000 characters).'
    }
  },
  footer: {
    explore: 'Explore',
    follow: 'Find me online',
    top: 'Back to top',
    privacy: 'Privacy',
    copyright: '© {year} Imran Ahmed',
    credit: 'Designed & built by Imran Ahmed, with ♥',
    heart: 'love',
    ctaTitle: 'Have an idea or a project in mind?',
    ctaText: 'Send me a message — you will get a reply by email.',
    ctaButton: 'Start a conversation',
    resources: 'Resources',
    resume: 'Download CV',
    sitemap: 'Sitemap',
    getInTouch: 'Get in touch'
  },
  search: {
    title: 'Search the site',
    placeholder: 'Search projects and articles…',
    hint: 'Type to search. Arrow keys move, Enter opens, Esc closes.',
    projects: 'Projects',
    articles: 'Articles',
    pages: 'Pages',
    empty: 'Nothing found for “{q}”.',
    recent: 'Recent searches',
    clear: 'Clear',
    loading: 'Loading…',
    error: 'Search is unavailable right now.'
  },
  notFound: { title: 'This page does not exist', text: 'The link may be old or mistyped. Try the projects, or go back home.', home: 'Back to home' },
  error: { title: 'Something went wrong', text: 'The page could not be loaded. You can try again.', retry: 'Try again' },
  maintenance: { title: 'Back soon' },
  privacy: {
    title: 'Privacy',
    updated: 'Last updated: 16 November 2026',
    sections: [
      { heading: 'What stays in your browser', body: 'Your language (a cookie called NEXT_LOCALE, one year), your theme and motion choices, and whether you have already seen the intro are kept in your browser. They never leave your device.' },
      { heading: 'The contact form', body: 'If you send a message, your name, email address, subject and message are saved in the site’s Firebase database (Google Cloud). Only the site owner can read them, and they are used only to reply to you. Email the address below to have a message deleted.' },
      { heading: 'Article views', body: 'Each article keeps an anonymous view counter. It is a single number and holds no personal data.' },
      { heading: 'Abuse protection', body: 'Firebase App Check with Google reCAPTCHA can run in the background to block automated abuse. Google processes the signals it needs for that under its own privacy policy.' },
      { heading: 'Third parties', body: 'Fonts are served from this site. Videos embedded in articles use YouTube’s privacy-enhanced domain. Links to social profiles lead to services that have their own policies.' },
      { heading: 'Questions and deletion requests', body: 'Write to {email}.' }
    ],
    analytics: { heading: 'Analytics', body: 'Analytics is switched on for this site: Google Analytics (through Firebase) measures page visits and may set cookies.' }
  }
};
export type Messages = typeof en;
