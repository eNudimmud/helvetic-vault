import type { Dict } from './fr';

const en: Dict = {
  code: 'en',
  label: 'English',
  htmlLang: 'en',

  nav: {
    services: 'Services',
    engine: 'E*NKI engine',
    method: 'Method',
    pricing: 'Pricing',
    about: 'About',
    contact: 'Contact',
    cta: 'Book a call',
    menu: 'Menu',
    close: 'Close',
    skip: 'Skip to content',
    language: 'Language',
  },

  hero: {
    eyebrow: 'Agentic automation · Swiss SMEs',
    title: 'Your repetitive work, automated. Your business, still yours to run.',
    lede: 'I set up AI agents that handle your admin, your orders and your client follow-up. Every deliverable is checked and signed by a human before it reaches you.',
    ctaPrimary: 'Book a call',
    ctaSecondary: "I don't know where to start",
    note: 'Free assessment · 45 minutes · no commitment',
    ledgerTitle: 'Three examples, from the same farm',
    ledgerCaption: "These three farming examples distinguish a proposed action, the result of running it and the human check.",
  },

  ledger: {
    legend: 'Choose an example',
    scenarios: [
      {
        tab: 'Orders',
        title: "Thursday 06.08 · today's boxes",
        meta: '38 boxes',
        gain: 'Estimated saving: 4 h 20 per week',
        rows: [
          {
            state: 'prepared',
            time: '07:12',
            label: 'Prepared',
            text: "38 boxes composed from today's harvest, 2 substitutions proposed (fennel → chard).",
          },
          {
            state: 'observed',
            time: '07:14',
            label: 'Observed',
            text: '38 delivery notes printed, 4 client emails sent, 1 delivery failure reported.',
          },
          {
            state: 'verified',
            time: '08:03',
            label: 'Verified',
            text: 'Checked and signed — substitution rejected for 1 client with an allergy, corrected by hand.',
          },
        ],
      },
      {
        tab: 'Invoicing',
        title: 'Friday 31.07 · month-end close',
        meta: '52 invoices',
        gain: 'Estimated saving: 6 h per month',
        rows: [
          {
            state: 'prepared',
            time: '06:40',
            label: 'Prepared',
            text: '52 invoices drafted from the delivery notes, 3 quantity discrepancies flagged.',
          },
          {
            state: 'observed',
            time: '06:44',
            label: 'Observed',
            text: '49 invoices sent, 3 held back, 1 invalid email address.',
          },
          {
            state: 'verified',
            time: '09:15',
            label: 'Verified',
            text: 'Checked and signed — 2 discrepancies confirmed by the client, 1 corrected before sending.',
          },
        ],
      },
      {
        tab: 'Reminders',
        title: 'Monday 04.08 · overdue payments',
        meta: '7 cases',
        gain: 'Estimated saving: 2 h per month',
        rows: [
          {
            state: 'prepared',
            time: '08:05',
            label: 'Prepared',
            text: '7 reminders drafted, tone matched to how long the payment has been overdue. None sent.',
          },
          {
            state: 'observed',
            time: '08:31',
            label: 'Observed',
            text: '5 reminders sent after your approval, 2 set aside at your request.',
          },
          {
            state: 'verified',
            time: '08:34',
            label: 'Verified',
            text: 'Checked and signed — 1 client in dispute removed from the list before sending.',
          },
        ],
      },
    ],
  },

  proof: {
    prepared: {
      label: 'Prepared',
      short: 'What the agent proposes',
      text: 'Before acting, the agent writes down what it intends to do. You can read it, refuse it, or change it.',
    },
    observed: {
      label: 'Observed',
      short: 'What actually happened',
      text: 'Every executed action is logged with its timestamp and outcome, failures included. Nothing is erased.',
    },
    verified: {
      label: 'Verified',
      short: 'What a human signed',
      text: "Nothing reaches you until a human has checked it. If I can't verify it, I don't ship it.",
    },
  },

  trust: [
    { value: '3', label: 'trades practised from the inside: plans, soil, code' },
    { value: 'CHF 0', label: 'the assessment and its written summary, no commitment' },
    { value: '48 h', label: 'response time, held even mid-season' },
    { value: '1', label: 'named human who signs every deliverable' },
  ],

  intro: {
    eyebrow: 'Where I come from',
    title: 'Three trades, the same paperwork.',
    body: [
      'I started with drawings. A diploma as an architectural assistant, and long enough to see from the inside what really fills a practice\'s week: tenders, quantity take-offs, cost estimates, site minutes, chasing people. All of it is billed — and that is precisely the problem. These are architect hours, paid at an architect\'s rate, for work that does not require one.',
      'Then the soil. I have been an independent market gardener since {gardener}, on a Vaud holding farmed organically since {since}. I grow, deliver and invoice there, and I face the same disruptions as any small Swiss business.',
      'And code alongside: back-end, integrations, autonomous agents. The first agents I put into production run on my own crops. When an automation breaks there, it costs me my harvest and my clients. That changes how you build.',
      'Three worlds with nothing in common — except the hours spent producing documents instead of doing the job. That is exactly where I work.',
    ],
    docsTitle: 'The same documents, under three names',
    docsNote: 'What I automate are not "processes". They are these documents, one at a time.',
    docs: [
      {
        trade: 'Architecture practice',
        items: [
          'Tenders and bid comparisons',
          'Quantity take-offs and cost estimates',
          'Site minutes',
          'Valuations, payment applications and chasing',
        ],
      },
      {
        trade: 'Accountancy, professional firm',
        items: [
          'Incoming documents to file and enter',
          'Bank reconciliations',
          'VAT returns',
          'Chasing and year-end preparation',
        ],
      },
      {
        trade: 'Farm, retail',
        items: [
          'Orders arriving on three channels',
          'Delivery notes',
          'Traceability and inspections',
          'Invoicing and overdue payments',
        ],
      },
    ],
  },

  diagnostic: {
    eyebrow: 'The starting point',
    title: 'The assessment is free, and it produces something you keep.',
    lede: 'Forty-five minutes of conversation, then a written summary within three days. It is yours, whether or not we end up working together.',
    items: [
      {
        title: 'What your paperwork costs you',
        text: 'Every repetitive task counted in hours per year, then converted into francs at your hourly rate. That is your benchmark, not my quote.',
      },
      {
        title: 'What can be automated',
        text: 'The list, ranked by real gain and by difficulty. Not the flashiest one: the most profitable one.',
      },
      {
        title: 'What cannot, and why',
        text: 'A provider who finds everything automatable is not credible. Some things belong in your hands, and I tell you which.',
      },
      {
        title: 'The first project, costed',
        text: 'One process, its duration, its fixed price, and what is explicitly excluded from it.',
      },
    ],
    cta: 'Book 45 minutes',
    note: 'No obligation to continue. If your project does not hold up, I say so there and then, free of charge.',
  },

  engine: {
    eyebrow: 'E*NKI engine',
    title: 'The sovereign, public and auditable engine behind every mandate.',
    lede: 'E*NKI engine orchestrates your agents inside a written scope. The code is public on GitHub under the GNU AGPL-3.0 licence: you can read it, have it audited and take it over. No black box, no captive format.',
    repoCta: 'View the code on GitHub',
    pageCta: 'Discover E*NKI engine',
    repoNote: '{license} licence · public repository · no account needed to read it',
    commercial: 'A commercial licence is available for any closed-service operation.',
    transparencyTitle: 'Full transparency',
    transparencyLede: 'A guarantee you cannot verify is not a guarantee. The engine is published so that you, your IT team or an auditor can inspect it.',
    transparency: [
      {
        title: 'Public code, fully auditable',
        text: 'The GitHub repository holds the engine, the safeguards and the documentation. Nothing sits behind a closed binary.',
      },
      {
        title: 'Real reversibility',
        text: 'Configuration, logs and code remain readable outside the tool. You can take the instance over, hand it to another provider, or roll back.',
      },
      {
        title: 'No captive format',
        text: 'Notes, scope and traces are standard files. The day you stop, you keep what belongs to you.',
      },
      {
        title: 'GNU AGPL-3.0 licence',
        text: 'Open use is covered by AGPL-3.0. Closed or commercial operation outside that frame requires a dedicated commercial licence.',
      },
    ],
    sovereigntyTitle: 'Swiss and Francophone sovereignty',
    sovereigntyLede: 'E*NKI engine is designed for SMEs and independent professionals in Switzerland and the French-speaking area, Europe and the EEA, under the revised FADP and the GDPR.',
    sovereignty: [
      {
        title: 'Residency of your choice',
        text: 'Data can stay in Switzerland, in the EEA, or locally on your premises. Transfers outside that frame are refused unless authorised in writing.',
      },
      {
        title: 'Self-hosted Docker',
        text: 'Each client can deploy a single-tenant Docker instance: one engine, one file, no mixing with another client.',
      },
      {
        title: 'Hybrid gateway',
        text: 'Data stays with you; only agreed processing goes through the gateway. The choice is made at scoping, not afterwards.',
      },
      {
        title: 'FADP and GDPR',
        text: 'The engine requires human review of automated individual decisions, in line with Art. 21 FADP and Art. 22 GDPR.',
      },
    ],
    safeguardsTitle: 'Safeguards and security by design',
    safeguardsLede: 'The controls are not operating instructions. They sit in the engine, before any execution.',
    safeguards: [
      {
        title: 'Strict multi-tenant isolation',
        text: 'Each instance carries its identifier in the session, the log, the tool registry and handoffs. Crossing tenants is an error, not a warning.',
      },
      {
        title: 'Action Firewall',
        text: 'A deterministic action firewall checks every tool call before execution. Anything outside the scope is refused, with no exception the agent can negotiate.',
      },
      {
        title: 'Fail-closed human validation',
        text: 'No critical action leaves without explicit approval from a named person. If there is doubt, the engine stops: it never assumes consent.',
      },
      {
        title: 'Prompt-injection protection',
        text: 'Spotlighting separates trusted instructions from external content. A document or an email cannot pass itself off as an engine instruction.',
      },
      {
        title: 'Chained audit log',
        text: 'The log is append-only and verifiable. Each line carries the fingerprint of the previous one; deleting or altering a line breaks the chain.',
      },
    ],
    guaranteesTitle: 'The guarantees, in the code',
    guarantees: [
      {
        title: 'Nothing goes out without a signature',
        code: 'proposal → scope → internal work → signature → send',
        text: 'The engine separates what is prepared from what goes out. An automation cannot produce an outbound action until a named human has signed. This is not an instruction someone can forget: it is the order of operations.',
      },
      {
        title: 'Your contract outranks the tool',
        code: 'effective scope = your scope ∩ the component\'s scope',
        text: 'Every component declares what it needs. The engine crosses that declaration with the scope you signed and keeps only the intersection. A component can never grant itself more rights than your contract.',
      },
      {
        title: 'Nothing leaves your folder',
        code: 'a single gateway for every read and every write',
        text: 'Directory traversal, absolute paths and symbolic links are refused. The log and the stop button are out of reach of the automations themselves.',
      },
      {
        title: 'The log is chained',
        code: 'every line carries the fingerprint of the previous one',
        text: 'Deleting or altering a line breaks the chain, and verification reports it immediately. Failures appear alongside successes: a log with no failures is a doctored log.',
      },
    ],
    onboardingTitle: 'Guided onboarding, no technical files',
    onboardingLede: 'From the first launch, E*NKI engine includes its own welcome persona. It introduces itself, then guides you through seven steps to configure the full instance.',
    onboarding: [
      { title: 'Company', text: 'Name, sector, team size and country: the frame of your instance.' },
      { title: 'Use cases', text: 'The work to automate, ranked against your actual business.' },
      { title: 'Autonomy and approval', text: 'What the agent may prepare alone, and what needs your consent.' },
      { title: 'Residency and legal frame', text: 'Switzerland, EEA or local, with FADP, GDPR, or both.' },
      { title: 'Connectors', text: 'The tools to connect, with least privilege for each access.' },
      { title: 'Custom persona', text: 'Name, tone, language and limits of the agent that will work for you.' },
      { title: 'Budget and stop', text: 'Usage caps, the named signer and the kill-switch contact.' },
    ],
    standardsTitle: 'Open standards',
    standardsLede: 'E*NKI engine relies on the interoperability standards current at the end of 2026, so your tools and providers can connect without lock-in.',
    standards: [
      {
        title: 'MCP with pinned manifest',
        text: 'Tools are declared per tenant. The manifest is pinned by SHA-256 fingerprint: a changed connector does not go unnoticed.',
      },
      {
        title: 'A2A v1.0.0',
        text: 'Each instance publishes an Agent Card compliant with A2A v1.0.0, so other agents can discover it without a proprietary protocol.',
      },
      {
        title: 'Agent Skills',
        text: 'Business components follow the Agent Skills format: discovery, then activation, with progressive loading.',
      },
    ],
    ownTitle: 'What you own',
    own: [
      'Your instance configuration: scope, data sources, settings',
      'The complete log of everything prepared, executed and approved',
      'The code of E*NKI engine and the components, under the GNU AGPL-3.0 licence',
      'No proprietary format, no captive licence, no dependency on me',
    ],
    stackTitle: 'What runs, and where',
    stackLede: "I combine E*NKI engine, AI agents and a knowledge base your team can maintain.",
    stack: [
      {
        name: 'E*NKI engine',
        role: 'the engine',
        text: 'The code I wrote: scope, Action Firewall, human validation, chained log. GNU AGPL-3.0 licence, public repository, handed over with the mandate.',
      },
      {
        name: 'Hermes Agent — Nous Research',
        role: "agent coordination",
        text: "Hermes coordinates specialised agents, reuses approved procedures and follows up on schedule. I build connections to your tools and help you select a model for each job.",
      },
      {
        name: 'Obsidian',
        role: "your instance's memory",
        text: "Your notes and the agent's conclusions are text files on your disk, readable with any editor. Free for professional use. The day you stop everything, you keep the files.",
      },
    ],
    deployTitle: 'Two modes, and what leaves in each',
    deployLede: "The two approaches can work together with separate tasks and permissions. We specify the model and data flows for each step.",
    deploy: [
      {
        name: 'Fully local',
        flow: "Processing on your infrastructure",
        text: "The model runs on your hardware. For an entirely local setup, we also check storage, backups, connected tools and supporting services. The single-tenant Docker instance stays with you.",
      },
      {
        name: 'Hybrid mode',
        flow: "Data with you, agreed processing",
        text: "The hybrid gateway keeps data inside your scope. The model provider receives only what was authorised for that step.",
      },
    ],
    limitsTitle: 'What it does not do yet',
    limitsLede: 'A provider with nothing but strengths is not credible. Here is the real state of things, today.',
    limits: [
      'The components read files, not yet all of your business software. Each real connection is built during scoping, one at a time.',
      'The signature carries a person\'s name, not yet a personal cryptographic key. The log is verifiable; the signer\'s identity rests on your organisation.',
      'Helvetic Vault installs and operates E*NKI engine under a mandate, with a written scope. Guided onboarding avoids editing technical files; it does not replace scoping.',
    ],
    why: 'Why make all this public? Because a guarantee you cannot verify is not a guarantee. If you are hesitating between two providers, ask to see the other one\'s code.',
  },

  services: {
    eyebrow: 'Services',
    title: "What kind of support do you need?",
    lede: "Start with one task, connect teams or build a custom system. These options give you a starting point.",
    cta: 'View this pathway',
    deliverablesTitle: 'What you get',
    examplesTitle: 'Concrete examples',
    allCta: 'Find my pathway in 3 minutes',
  },

  pathways: {
    discovery: {
      name: 'Discovery',
      for: "Independent professionals and small teams",
      promise: "Delegate a first assignment to AI.",
      lede: "We agree on a useful outcome, which tools to connect and what stays in your hands.",
      fears: [
        {
          q: 'Will I lose control of my business?',
          a: "No. The agent is not allowed to decide anything. It prepares, it executes what you authorised, and it stops the moment it steps outside the boundary. Passwords and access stay with you.",
        },
        {
          q: 'Will this replace my staff?',
          a: "You decide what to delegate. Agents can handle a complete assignment while your team retains the decisions and exceptions you specify.",
        },
        {
          q: 'I know nothing about computers.',
          a: "That's the normal starting point for most of my clients. You have nothing to learn: you receive the result by email or inside the tool you already use. Everything technical stays on my side.",
        },
        {
          q: 'What will this actually cost me?',
          a: "The assessment is free. After that, a project is a fixed price announced upfront, not a meter running. If I misjudge the effort, that's my problem, not your invoice.",
        },
      ],
      deliverables: [
        "An objective and measures of success agreed with you",
        "One complete assignment automated from start to finish",
        'A one-page guide in plain language, no jargon',
        'A stop button: you shut everything down yourself, in one action',
      ],
      examples: [
        "Identify promising leads and prepare personalised outreach",
        "Adapt an approved visual for every campaign format",
        "Gather relevant information ahead of every meeting",
        "Turn meeting decisions into tasks and track deadlines",
      ],
    },
    operations: {
      name: 'Operations',
      for: "Creative · sales · field operations · administration · support",
      promise: "Connect teams and tools from request to delivery.",
      lede: "You already have tools and habits. The point isn't to replace them, it's to slot automation between the existing tools without interrupting the business.",
      fears: [
        {
          q: 'What about my client data?',
          a: 'Processing compliant with the revised Swiss FADP and the GDPR. Hosting in Switzerland or the EU depending on your requirement, data minimisation, a signed processing agreement, and a records register handed over. Sensitive data does not leave the agreed perimeter.',
        },
        {
          q: 'Will this interrupt my business?',
          a: 'Rollout runs alongside your current process: for two to four weeks the old and the new run in parallel and the results are compared. We only switch over when the numbers agree.',
        },
        {
          q: 'Am I becoming dependent on you?',
          a: 'The code, the configuration and the documentation belong to you and are handed over. No proprietary formats, no captive licences. You can take the work in-house or hand it to someone else at any point.',
        },
        {
          q: 'What if the agent gets it wrong in front of a client?',
          a: 'Nothing client-facing goes out without approval, unless you explicitly decide otherwise after an observation period. By default, the agent drafts and a human sends.',
        },
      ],
      deliverables: [
        "Automation of 2 to 4 processes selected with your teams",
        "Connections to your existing software",
        'Records register and FADP / GDPR compliance documentation',
        'Monthly prepared / observed / verified dashboard',
      ],
      examples: [
        "Sales · qualify leads, prepare proposals and track replies",
        "Communications · produce campaign images and videos from a brief, with sign-off before release",
        "Construction · reschedule work after a late delivery and notify affected teams",
        "Research · cross-check sources and assign follow-up actions",
        "Support · recover the context, prepare a reply and track resolution",
      ],
    },
    web3: {
      name: 'Agentic & Web3',
      for: 'Blockchain startups · DAOs · protocols · Crypto Valley',
      promise: 'Autonomous agents you can audit, and a regulatory position that holds.',
      lede: "Nobody needs to explain what an agent is to you. You need someone to make it verifiable, monitored, and defensible in front of a regulator or an investor.",
      fears: [
        {
          q: 'How do we hold Swiss compliance?',
          a: 'A map of applicable obligations (FINMA, AMLA, revised FADP), documentation of automated decisions, and a usable audit trail. I am not your lawyer: I produce the technical material your legal counsel needs, in a form they can work with.',
        },
        {
          q: 'What about smart contract security?',
          a: 'Code review, invariant monitoring in production, and alerts on anomalous behaviour. Active participation in public audit contests — reports available as references on request.',
        },
        {
          q: 'Our reputation cannot absorb an incident.',
          a: "That's precisely the argument for traceability: when something goes wrong, the difference between a crisis and a contained incident is your ability to show a timestamped record of what was proposed, executed and approved.",
        },
        {
          q: 'Are you pushing a token or an in-house protocol?',
          a: 'No. No token integration, no wallet to connect, no investment product. You pay for a service in Swiss francs, with an invoice.',
        },
      ],
      deliverables: [
        'Autonomous agents under mandate: perimeter, spending limits, emergency stop',
        'Security review and invariant monitoring in production',
        'Timestamped audit trail usable in regulatory review',
        'Machine-to-machine payment rails (x402, agent identity standards) where the use case justifies it',
      ],
      examples: [
        'Continuous protocol monitoring with human escalation on threshold',
        'Regulatory watch agent and report preparation',
        'Treasury operations automated under dual approval',
        'Technical compliance documentation for due diligence',
      ],
    },
    enterprise: {
      name: 'Enterprise',
      for: "Multiple teams, sites or systems",
      promise: "Scale proven workflows across the business.",
      lede: "We measure results in one department. Other teams can then adopt the process using their own tools, permissions and approval rules.",
      fears: [
        {
          q: 'Our legacy system integrates with nothing.',
          a: 'A prior audit before any commitment. Where no API exists, we work through files, scheduled exports or an intermediate layer. The core of the legacy system stays untouched.',
        },
        {
          q: 'The ROI is unclear.',
          a: "We measure before: volume, time spent, error rate of the current process. We measure after, on the same indicators. The first project is deliberately small so the number holds up in front of your board.",
        },
        {
          q: 'Who is accountable if it goes wrong?',
          a: 'A written governance framework: the agent\'s scope of action, escalation thresholds, a readable log, and a named human approver on each side. Major changes require explicit approval before deployment.',
        },
        {
          q: 'Will our IT department lose control?',
          a: 'The opposite: your team receives the code, the documentation and access to the logs. The point of the mandate is that they can take it over.',
        },
      ],
      deliverables: [
        'Prior audit: processes, volumes, systems, risks',
        'Phasing into short projects, each with its own success indicator',
        'Written governance framework (scope, thresholds, escalation, logging)',
        'Knowledge transfer to your internal team',
      ],
      examples: [
        'Automatic reconciliation between orders, deliveries and invoicing',
        'Extraction and structuring of incoming documents (PDFs, emails, forms)',
        'Consolidated cross-department dashboard',
        'Preparation of regulatory or quality reporting',
      ],
    },
  },

  method: {
    eyebrow: 'Our method',
    title: "You can verify every step.",
    lede: "We define a target and how to measure it. You see what the agent prepares, what it does and what requires approval.",
    stepsTitle: 'How it runs, from the first call to going live',
    steps: [
      {
        title: 'Assessment',
        duration: '45 min · free',
        text: "We define your goal and constraints. Within three days I send a written assessment, even if you stop there.",
      },
      {
        title: 'Scoping',
        duration: '1 week',
        text: "We select the first assignment and agree on the right measures, such as meetings booked, output approved or deadlines met. We document permissions before development.",
      },
      {
        title: 'Build',
        duration: '2 to 4 weeks',
        text: 'The automation is built and runs alongside your current process. You receive the logs from day one, errors included.',
      },
      {
        title: 'Switch-over',
        duration: 'when the numbers agree',
        text: "We only switch when the agent's results and the human's results agree over an agreed period. Otherwise we fix it, or we drop it.",
      },
      {
        title: 'Operation',
        duration: 'monthly mandate, optional',
        text: 'Monitoring, adjustments and a monthly report. Cancellable on 30 days notice, no penalty, with full handover of code and documentation.',
      },
    ],
    guaranteeTitle: 'Four guarantees, written into the contract',
    guarantees: [
      {
        title: 'A human signs',
        text: 'No deliverable goes out until a named person has read and approved it. That person is me.',
      },
      {
        title: 'Complete logs',
        text: 'Failures are logged alongside successes. A log containing only successes is a doctored log.',
      },
      {
        title: 'Immediate stop',
        text: 'You can shut the agent down in one action, without going through me, at any time.',
      },
      {
        title: 'Reversibility',
        text: 'Code, configuration and documentation belong to you. You can walk away with them, or roll back.',
      },
    ],
    ledgerTitle: "How do I read an activity log?",
  },

  responsibilities: {
    eyebrow: 'Who does what',
    title: 'What stays on your side.',
    lede: 'An honest automation also states what it does not cover. These four things stay with you, deliberately.',
    items: [
      {
        title: 'Your backups',
        text: 'I work on your systems, I do not replace them. Your backups remain your safety net, and I check they exist before starting.',
      },
      {
        title: 'Access',
        text: 'Credentials and permissions stay yours. You give me what is needed, and you take it back whenever you decide.',
      },
      {
        title: 'The decision to switch over',
        text: 'I show you the numbers from the parallel run. Switching over — or dropping it — is your call.',
      },
      {
        title: 'A named approver',
        text: 'One person on your side follows the work and can say no. Without them an automation project drifts, however good the engineering.',
      },
    ],
  },

  dasa: {
    eyebrow: 'The initial assessment',
    title: 'What problem should automation solve?',
    lede: 'These four steps from Ryan Schuetter (Koerner Office, August 2026) guide our initial assessment.',
    letters: [
      { letter: 'D', title: 'Diagnose', text: 'We look at what a recurring task holds up elsewhere in your business and why.' },
      { letter: 'A', title: 'Articulate', text: 'You describe the problem in your own words and explain what needs to change.' },
      { letter: 'S', title: 'Systematise', text: 'We document the steps, rules and exceptions so your team can handle each case consistently.' },
      { letter: 'A', title: 'Automate', text: 'Once the process is clear, we connect your tools and use AI where it helps.' },
    ],
    note: 'The free 45-minute assessment covers the first two steps by video or on site. We then decide together whether the next two are worth pursuing.',
  },

  pricing: {
    eyebrow: 'Pricing',
    title: 'Fixed prices announced upfront. No hidden software subscription.',
    lede: "I sell service, not licences. You are not paying for one more piece of software: you are paying for a process that runs, and it belongs to you.",
    unit: 'CHF',
    tiers: [
      {
        name: 'Assessment',
        price: 'Free',
        meta: '45 minutes · video call or on site',
        text: 'A review of your repetitive tasks, costed in hours per month, with a list of what can be automated and what cannot.',
        includes: [
          '45-minute conversation',
          'Written summary within 3 days',
          'Time and cost estimate',
          'No obligation to continue',
        ],
        cta: 'Book the assessment',
        featured: false,
      },
      {
        name: 'Project',
        price: '{min} – {max}',
        meta: 'fixed price · 2 to 4 weeks',
        text: 'One process automated end to end, live and documented. The price depends on the number of systems to connect, not on the hours I spend.',
        includes: [
          'Written scope before we start',
          'Build and go-live',
          'Parallel running period',
          'Documentation and code handover',
          '30 days of fixes included',
        ],
        cta: 'Discuss a project',
        featured: true,
      },
      {
        name: 'Mandate',
        price: 'from {retainer}',
        meta: 'per month · 30 days notice',
        text: 'Running and monitoring what is live, adjustments as they come, and a monthly prepared / observed / verified report.',
        includes: [
          'Monitoring and alerting',
          'Adjustments included within an agreed volume',
          'Signed monthly report',
          'Priority on incidents',
          'Cancellable on 30 days, no penalty',
        ],
        cta: 'Talk about a mandate',
        featured: false,
      },
      {
        name: 'Audit & compliance',
        price: 'On request',
        meta: 'web3 · enterprise · regulated sectors',
        text: 'Security review, production monitoring, and documentation usable in regulatory review or due diligence.',
        includes: [
          'Code and scope review',
          'Invariant monitoring',
          'Timestamped audit trail',
          'Documentation for legal counsel',
        ],
        cta: 'Request a quote',
        featured: false,
      },
    ],
    scaleTitle: 'How the fixed price is calculated',
    scaleLede: 'The price depends on what has to be connected, not on the hours I spend. You can place your own case before you even call me.',
    scaleHead: { level: 'Case', condition: 'What defines it', price: 'Fixed price' },
    scale: [
      { level: 'Simple', condition: 'One source, one destination, data already in order', price: '{simple}' },
      { level: 'Standard', condition: 'Two systems to connect, data already in order', price: '{standard}' },
      {
        level: 'Complex',
        condition: 'Two systems, plus extraction from free-form documents (PDFs, emails, photos)',
        price: '{complex}',
      },
      {
        level: 'Beyond that',
        condition: 'Three systems or more, or data that has to be put in order first',
        price: 'Two projects',
      },
    ],
    rulesTitle: 'Three rules that protect you as much as they protect me',
    rules: [
      {
        title: 'One project, one process',
        text: 'The scope fits in a single sentence with no « and ». « Orders land in one consolidated list every morning » is a project. Adding delivery notes and invoices makes it three. That split is what makes a firm price possible.',
      },
      {
        title: '{deposit}% deposit at scoping',
        text: 'The balance on go-live. Nothing is invoiced until the scope is written down and signed.',
      },
      {
        title: 'Overrun ceiling at {cap}%',
        text: 'If I have misjudged by more than half, I stop: I deliver what works, document the rest, and refund you pro rata. You do not fund my misjudgements.',
      },
    ],
    notesTitle: 'What is always true',
    notes: [
      'Amounts in Swiss francs, excluding VAT where applicable.',
      'The fixed price is set before we start and does not move as long as the scope does not move. Anything added along the way is handled as a costed amendment, never as a surprise invoice.',
      'No licence fees, no software subscription imposed from my side.',
      'Any third-party costs (hosting, APIs) are listed separately and charged at cost.',
      'Code and data belong to you, from the first deliverable onwards.',
    ],
  },

  about: {
    eyebrow: 'About',
    title: "Three trades, a code editor, and one rule: never ship what I can't verify.",
    founderTitle: 'Who answers you',
    founderBody: [
      'I am a qualified architectural assistant. That is where I saw from the inside what tenders, take-offs, site minutes and chasing represent in a practice\'s week. This work is billed, and billed dearly: they are architect hours spent producing documents. It is why I know what I am talking about when I walk into a practice, a firm or an accountancy office.',
      'I have also been an independent market gardener since {gardener}, on a Vaud holding farmed organically since {since}. I grow, deliver and invoice there, and I face the same disruptions as any small Swiss business.',
      'And I build: back-end, integrations, autonomous systems, on-chain security. Self-taught, in production, with real users — myself included.',
      'These three positions are not a marketing angle, they are a working method. I test on my own crops before proposing anything to a client. What does not survive a harvest week does not leave here.',
    ],
    agentTitle: 'E*NKI engine',
    agentBody: [
      'E*NKI engine is the execution engine I built and use for mandates. It prepares, it executes within a defined perimeter, it logs everything. The code is public, under the GNU AGPL-3.0 licence.',
      "It is not your point of contact. Helvetic Vault runs a mandate, not a captive licence. An agent doesn't sign a deliverable: I do.",
    ],
    governanceTitle: 'Governance',
    governance: [
      {
        title: 'Written scope',
        text: 'What the agent may do is written down before we start. Anything outside it triggers escalation to a human.',
      },
      {
        title: 'Approval of major changes',
        text: 'Structural changes go through explicit human approval. Minor corrections are logged and reported.',
      },
      {
        title: 'Full traceability',
        text: 'A timestamped log, failures included, available to you at any time for the duration of the mandate.',
      },
      {
        title: 'No conflict of interest',
        text: 'I resell no licences, take no vendor commission, and place no financial products. My income comes from the service only.',
      },
    ],
    ethicsTitle: "What I don't do",
    ethics: [
      'Automate a job cut and present it as an efficiency gain.',
      "Ship a system I can't explain to the person who has to use it.",
      'Have an agent write a message that pretends to come from a human.',
      'Move personal data outside the agreed perimeter, whatever the technical reason.',
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: "Let’s talk about your project.",
    lede: "Tell me about your idea or use five questions to get started.",
    directTitle: 'Or directly',
    directText: 'If you already know what you want, write to me.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    bookLabel: 'Book a slot',
    availability: "Free consultations year-round. We confirm the start date before you commit.",
    responsePrefix: 'Reply within',
  },

  qualifier: {
    title: 'Qualification questionnaire',
    step: 'Question',
    of: 'of',
    next: 'Next',
    back: 'Back',
    restart: 'Start over',
    resultEyebrow: 'Recommended pathway',
    resultLead: 'Based on your answers, this is the most suitable starting point.',
    seePathway: 'View this pathway in detail',
    continue: 'Continue to the form',
    open: {
      legend: 'Two questions, in your own words',
      optional: 'Optional — but this is what makes my reply useful rather than generic.',
      blockerLabel: 'What is blocking you today?',
      blockerPlaceholder: 'No time to learn it, fear of losing control, unclear budget, a bad past experience…',
      triedLabel: 'What have you already tried?',
      triedPlaceholder: 'Software you gave up on, a provider, a spreadsheet that outgrew itself, nothing at all…',
    },
    questions: [
      {
        id: 'org',
        legend: 'Your organisation today',
        options: [
          { value: 'artisan', label: "Independent professional or team of fewer than 5" },
          { value: 'service', label: "Team of 5 to 19" },
          { value: 'web3', label: 'Blockchain startup, DAO or protocol' },
          { value: 'sme', label: "Company of 20 or more" },
        ],
      },
      {
        id: 'goal',
        legend: "Which outcome matters most to you?",
        options: [
          { value: 'admin', label: 'Admin: orders, invoices, data entry, paperwork' },
          { value: 'clients', label: 'Client relationship: quotes, follow-ups, bookings, support' },
          { value: 'agent', label: "Web3 and blockchain automation" },
          { value: 'process', label: 'Internal processes across several tools or departments' },
        ],
      },
      {
        id: 'level',
        legend: 'Your experience with AI',
        options: [
          { value: 'none', label: "None — I've never used this kind of tool" },
          { value: 'some', label: "I use a few tools but haven't automated anything" },
          { value: 'building', label: 'We already build in-house' },
        ],
      },
      {
        id: 'data',
        legend: 'Your data constraints',
        options: [
          { value: 'standard', label: 'Nothing particularly sensitive' },
          { value: 'sensitive', label: 'Client or health data — FADP / GDPR strictly required' },
          { value: 'regulated', label: 'Regulated sector — FINMA, AMLA or equivalent' },
        ],
      },
      {
        id: 'horizon',
        legend: 'Your timeline',
        options: [
          { value: 'now', label: "It's urgent, within the month" },
          { value: 'quarter', label: 'This quarter' },
          { value: 'explore', label: "I'm exploring, no fixed date" },
        ],
      },
    ],
  },

  form: {
    title: 'Write to me',
    lede: 'Your questionnaire answers are carried over into the message automatically.',
    name: 'Name',
    org: 'Company or farm',
    email: 'Email',
    phone: 'Phone (optional)',
    message: 'Your situation in a few lines',
    messagePlaceholder: "Your goal, current tools and what is holding you back…",
    pathway: 'Pathway',
    consent:
      'I agree that these details may be used to get back to me. They are never sold or used for anything else.',
    humanNote: 'I read every reply myself. No automated response, no agent answering in my place.',
    submit: 'Send message',
    sending: 'Sending…',
    successTitle: 'Message sent',
    successText:
      "You'll get a reply within {time}. If nothing arrives, check your spam folder then write directly to {email}.",
    errorTitle: 'Sending failed',
    errorText:
      "The form couldn't reach the server. Write directly to {email} — your message is kept below and can be copied.",
    mailtoButton: "Open my email app",
    mailtoReady: "Draft ready to send",
    mailtoNotice: "Confirm sending in your email app. If it does not open, copy your message and email {email}.",
    required: 'Required field',
    invalidEmail: 'Incomplete email address',
    consentRequired: 'Please tick this box so I am allowed to reply.',
  },

  faq: {
    eyebrow: 'Frequently asked',
    title: 'What people ask me before signing.',
    items: [
      {
        q: 'Do I have to change my current tools?',
        a: 'Almost never. Automation slots between the tools you already have. Replacing a tool that works is the surest way to stall a project for six months.',
      },
      {
        q: 'How long before I see a concrete result?',
        a: "The assessment takes 45 minutes. You receive a written summary within three days. A first trial alongside your current process typically takes two to four weeks, depending on integrations.",
      },
      {
        q: 'What happens if you are no longer available?',
        a: 'Code, configuration and documentation are with you from the first deliverable, in standard formats. Another developer can pick it up without me.',
      },
      {
        q: 'Can I read the E*NKI engine code?',
        a: 'Yes. E*NKI engine is public on GitHub under the GNU AGPL-3.0 licence. You can audit it, have it audited and take it over. A commercial licence is available for closed-service operation.',
      },
      {
        q: 'Do you work outside French-speaking Switzerland?',
        a: 'Yes, remotely across Switzerland and the EU. On-site visits are limited to French-speaking Switzerland and the Lake Geneva region, unless the mandate justifies otherwise.',
      },
      {
        q: 'Do you use my data to train models?',
        a: 'No. Your data serves your mandate and nothing else. Processing activities, hosting and any subprocessors are listed in a register handed over to you.',
      },
      {
        q: 'What is the smallest business you take on?',
        a: "One person. Helvetic Vault's first client is a market garden: if the time saved is real, size doesn't matter.",
      },
      {
        q: 'Do you invoice in crypto?',
        a: 'No. Invoice in Swiss francs, payment by bank transfer. On-chain technology is a technical field I work in, not a payment method I impose.',
      },
      {
        q: "What if my project isn't feasible?",
        a: "I'll say so at the assessment, free of charge. A mandate launched on a shaky scope costs both sides more than an honest no.",
      },
    ],
  },

  cta: {
    title: 'The assessment is free and commits you to nothing.',
    text: "We agree on the outcome during a 45-minute call. Within three days you receive a written assessment of benefits to verify and expected costs.",
    primary: 'Book a call',
    secondary: 'Take the questionnaire',
  },

  footer: {
    tagline: "Your AI. Your rules.",
    nav: 'Navigation',
    legalNav: 'Legal',
    contactNav: 'Contact',
    languageNav: 'Language',
    rights: 'All rights reserved.',
    builtWith: 'Static site, no advertising trackers and no analytics cookies.',
  },

  legal: {
    title: 'Legal notice',
    updated: 'Last updated',
    sections: [
      {
        h: 'Publisher',
        p: 'This site is published by {legalName}, {address}. Contact: {email}.',
      },
      {
        h: 'Registration',
        p: 'Swiss business identification number (UID): {ide}. VAT number: {vat}. Where a number is not shown, registration is in progress and the information will be published once issued.',
      },
      {
        h: 'Hosting',
        p: 'The site is hosted as static files. The host name and country of establishment are provided on request to {email}.',
      },
      {
        h: 'Intellectual property',
        p: 'The text, structure and visual identity of this site belong to the publisher. Full reproduction without written permission is prohibited. Deliverables produced under a client mandate belong to the client, as set out in the service contract.',
      },
      {
        h: 'Nature of the services',
        p: 'The services offered constitute a mandate within the meaning of articles 394 et seq. of the Swiss Code of Obligations: the publisher undertakes to carry out the agreed work with due diligence, without guaranteeing any specific outcome. The exact scope, the limits of liability and the ownership of deliverables are set out in the contract signed with the client, which prevails over the content of this site.',
      },
      {
        h: 'Liability',
        p: 'The information published here is indicative and constitutes neither legal advice, nor financial advice, nor a guarantee of results. The publisher accepts no liability for use made of it outside a formalised mandate.',
      },
      {
        h: 'Governing law',
        p: 'This site and the services arising from it are governed by Swiss law. Jurisdiction lies at the publisher\'s registered seat, subject to mandatory consumer protection provisions.',
      },
    ],
  },

  privacy: {
    title: 'Data protection',
    updated: 'Last updated',
    lede: 'This document sets out what this site collects, why, and what you can require. It applies the revised Swiss Federal Act on Data Protection (FADP) and the General Data Protection Regulation (GDPR) where applicable.',
    sections: [
      {
        h: 'Data controller',
        p: '{legalName}, {address}. Any request regarding your data: {email}.',
      },
      {
        h: 'What the site collects',
        p: "No analytics cookies or advertising trackers. When enabled, booking uses your name, email, optional note, language and time slot to manage meetings and send updates. Hosting and email providers process the necessary data. Booking records are deleted 365 days after the meeting. Minimal technical logs are kept for 90 days. Keep your management link private.",
      },
      {
        h: 'Form data',
        p: 'Name, company, email address, optional phone number, questionnaire answers and the content of your message. Sole purpose: to get back to you and prepare the call. Legal basis: your consent, withdrawable at any time.',
      },
      {
        h: 'Retention',
        p: 'Twelve months where nothing follows, then deletion. Under a mandate, the statutory Swiss retention period for business records applies.',
      },
      {
        h: 'Disclosure to third parties',
        p: 'No sale, no transfer for advertising purposes. Any technical providers used for form delivery or hosting act as processors and are listed on request.',
      },
      {
        h: 'Your rights',
        p: 'Access, rectification, erasure, objection and portability. A request sent to {email} receives a reply within thirty days. You may also contact the Swiss Federal Data Protection and Information Commissioner (FDPIC), or the supervisory authority of your country of residence in the EU.',
      },
      {
        h: 'Data processed under a mandate',
        p: 'This is covered by a separate processing agreement setting out scope, hosting location, retention periods and security measures in writing. Such data is never used to train models.',
      },
    ],
  },

  notFound: {
    title: 'Page not found',
    text: 'This address matches no page. The content may have moved, or the link may be incomplete.',
    cta: 'Back to the homepage',
  },

  seo: {
    booking: {"title": "Meeting · AI consultation in Switzerland", "description": "Arrange a 45-minute consultation, reschedule a meeting or contact Jean-Daniel."},
    academy: {title: "AI Academy · Build a skill and schedule a routine", description: "Nine open lessons on AI agents. Create, test and install a skill in Hermes, then schedule a daily plan."},
    home: {
      title: "Custom AI agents for Swiss businesses",
      description: "Your AI. Your rules. E*NKI engine, a public engine under GNU AGPL-3.0, automates your work on your infrastructure, in the cloud or both.",
    },
    services: {
      title: 'Our services — four pathways',
      description:
        'Discovery, Operations, Agentic & Web3, Enterprise: four automation pathways matched to your size and sector.',
    },
    method: {
      title: 'Our method — prepared, observed, verified',
      description:
        'Our trust standard: you see what the agent proposed, what it did, and who approved it. Complete logs, immediate stop, reversibility.',
    },
    engine: {
      title: 'E*NKI engine — public code, GNU AGPL-3.0',
      description:
        'E*NKI engine is Helvetic Vault’s sovereign engine: public and auditable code, Swiss or EEA residency, Action Firewall, fail-closed human validation and a chained log.',
    },
    pricing: {
      title: 'Pricing — free assessment, transparent fixed prices',
      description:
        'Free assessment, fixed-price project, monthly mandate cancellable on 30 days notice. No imposed software subscription, code and data belong to you.',
    },
    about: {
      title: 'About — organic grower and developer',
      description:
        'An organic market gardener from the Canton of Vaud who builds AI agents on E*NKI engine and tests them on his own farm before proposing them to clients.',
    },
    contact: {
      title: "Contact — your AI automation project",
      description: "Describe your project directly or answer five questions. Free 45-minute initial consultation with no obligation.",
    },
    legal: { title: 'Legal notice', description: 'Legal notice for the Helvetic Vault website.' },
    privacy: {
      title: 'Data protection',
      description: 'Personal data processing compliant with the revised Swiss FADP and the GDPR.',
    },
  },
};

export default en;
