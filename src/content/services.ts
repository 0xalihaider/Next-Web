import type { Service } from './types';

export const services: Service[] = [
  {
    slug: 'ai-agent-development',
    name: 'AI agent development',
    summary: 'Agents that read, decide and act inside limits you set.',
    metaTitle: 'AI agent development company',
    metaDescription:
      'Custom AI agents that work inside your systems with scoped tools, spending and action limits, human approval steps and a log of every run.',
    headline: 'AI agents with a job description, limits and a log',
    intro:
      'We build agents that take on one defined piece of work, use only the tools you allow, and stop to ask a person when a decision is theirs to make.',
    problem: {
      title: 'When an agent is worth building',
      lede: 'Some work is too varied for fixed rules. A model can do the reading; the engineering is everything around it.',
      today: ['Requests arrive in a hundred shapes', 'Someone reads each one before anything happens', 'Nobody can say why a step was taken'],
      after: ['The agent reads and prepares the action', 'A person approves what matters', 'Every run is logged and can be traced'],
    },
    builds: {
      title: 'What goes into an agent',
      items: [
        { title: 'A narrow role', body: 'One job, with a written list of the cases it hands back to your team.' },
        { title: 'Scoped tools', body: 'Only the actions the job needs, such as reading a ticket or drafting a reply.' },
        { title: 'Approval steps', body: 'Payments, deletions, external messages or anything you name wait for a person, with the facts shown.' },
        { title: 'Evaluation cases', body: 'Your real examples, scored before launch and after every change to the prompt or model.' },
      ],
    },
    example: {
      title: 'What it may do, and what it may not',
      lead: 'We write this table with you before any code. The agent works inside it, and the log shows that it did.',
    },
    steps: [
      { title: 'Watch the work', body: 'We sit with the people doing the task and collect real inputs, including the awkward ones.' },
      { title: 'Draw the boundary', body: 'Together we list what the agent does, what it asks about and what it leaves alone.' },
      { title: 'Build against examples', body: 'The agent is developed against your evaluation set, so progress is measured on your cases.' },
      { title: 'Release in stages', body: 'It starts by suggesting actions for a person to confirm. It acts alone only on the cases that have earned it.' },
    ],
    handover: ['The agent and its tool integrations', 'The evaluation set and how to run it', 'Run logs showing inputs, tool calls and outcomes', 'A written list of limits and escalation rules'],
    faqs: [
      { question: 'Which AI model will you use?', answer: 'We choose per task after testing on your examples, weighing accuracy, running cost, speed and where your data may be processed. The model sits behind an interface so it can be swapped.' },
      { question: 'What happens when the agent is wrong?', answer: 'Consequential actions wait for approval. Every run is logged, so a wrong result can be traced, added to the evaluation set and fixed.' },
      { question: 'Can it work with our existing software?', answer: 'Usually, if that software has an API, a database we can safely read, or an export. We check this during scoping, before you commit to a build.' },
    ],
    related: ['ai-automation', 'ai-integrations', 'custom-software-development'],
    ask: { title: 'Which decisions would you keep?', body: 'Tell us about the requests your team reads all day. We will say what an agent could prepare, and what should stay with a person.' },
  },
  {
    slug: 'ai-automation',
    name: 'AI automation solutions',
    summary: 'Workflows that handle documents, messages and handoffs.',
    metaTitle: 'AI automation solutions for operations',
    metaDescription:
      'Automate document intake, message triage and multi-system handoffs with workflows that use AI for judgement and fixed rules for everything else.',
    headline: 'Automation for work that starts with reading something',
    intro:
      'Invoices, forms, emails and tickets arrive as unstructured text. We build workflows that turn them into checked data and move them to the next step.',
    problem: {
      title: 'The part rules could never reach',
      lede: 'Manual hours collect where someone opens an attachment, works out what it is and retypes it.',
      today: ['Fields are retyped from emails and scans', 'Mistakes surface late', 'Volume means more hours'],
      after: ['AI reads the unstructured part', 'Fixed rules check totals and route', 'People see only the doubtful items'],
    },
    builds: {
      title: 'Typical building blocks',
      items: [
        { title: 'Intake', body: 'Inbox, upload, folder or webhook. Each item gets an ID.' },
        { title: 'Extraction and classification', body: 'Fields pulled out with a confidence score. Doubtful ones go to people.' },
        { title: 'Checks', body: 'Totals, matches and duplicates, verified by ordinary code.' },
        { title: 'Exception queue', body: 'A screen where your team resolves the rest, with the source document beside it.' },
      ],
    },
    example: {
      title: 'One supplier invoice, before and after',
      lead: 'An example. Software reads and checks; a person settles what is doubtful.',
      before: ['Open the email and its attachment', 'Work out who it is from', 'Retype the fields', 'Check the total by hand', 'Ask around when something does not match'],
      after: ['It arrives and gets an ID', 'AI reads the fields and marks what it is unsure of', 'Rules check totals, matches and duplicates', 'A person settles the doubtful ones, with the document beside them'],
    },
    steps: [
      { title: 'Count the cases', body: 'We sample recent work to see the formats, volumes and exceptions you really get.' },
      { title: 'Agree the measure', body: 'We pick what success means, such as items handled without touch or time to approval, and record today’s figure.' },
      { title: 'Run alongside', body: 'The workflow processes live items in parallel with your team until the results match.' },
      { title: 'Switch over', body: 'Traffic moves across in portions, with a documented way back to the manual process.' },
    ],
    handover: ['The workflow and its configuration', 'The exception screen your team uses', 'Monitoring and failure alerts', 'A runbook for retries, outages and rollback'],
    faqs: [
      { question: 'Do we need clean data first?', answer: 'No. Messy inputs are normal. We do need a representative sample of them, and access to whatever records the workflow has to match against.' },
      { question: 'Is AI always needed?', answer: 'No. If your inputs are structured, plain integration code is cheaper and more predictable, and we will tell you so.' },
      { question: 'What happens if a connected system is down?', answer: 'Items wait in a queue and are retried. Your team gets an alert if they keep failing, so nothing is silently dropped.' },
    ],
    related: ['business-process-automation', 'ai-agent-development', 'ai-integrations'],
    ask: { title: 'What does your team still retype?', body: 'Tell us what arrives, how often and where it has to go. We will say which part needs AI and which only needs a rule.' },
  },
  {
    slug: 'custom-software-development',
    name: 'Custom software development',
    summary: 'Internal systems shaped around how your operation runs.',
    metaTitle: 'Custom software development services',
    metaDescription:
      'Bespoke internal software for operations teams: clear data models, role-based access, audit history, automated tests and documented handover.',
    headline: 'Software that fits the process you actually have',
    intro:
      'When spreadsheets and off-the-shelf tools stop coping, we design and build the system your team works in every day.',
    problem: {
      title: 'Signs you have outgrown your tools',
      lede: 'Buying another product often adds one more place to look. A system built around your records removes them.',
      today: ['The same record lives in three places', 'One person understands the critical spreadsheet', 'New staff learn workarounds first'],
      after: ['One record, with its history', 'Rules written down and tested', 'Screens that match the job'],
    },
    builds: {
      title: 'What we put underneath',
      items: [
        { title: 'A data model you can explain', body: 'Records, relationships and states, agreed in plain language first.' },
        { title: 'Permissions by role', body: 'People see and change what their job requires, enforced server-side.' },
        { title: 'History', body: 'Who changed what and when, from the first release: it is hard to add later.' },
        { title: 'Tests on the rules that matter', body: 'Pricing, eligibility, scheduling and money rules are tested automatically.' },
      ],
    },
    example: {
      title: 'Rules you can check',
      lead: 'The rules that matter are written as tests, and they run before every release.',
    },
    steps: [
      { title: 'Map the process', body: 'We document how work moves today, including the steps that happen in chat and in people’s heads.' },
      { title: 'Prototype the screens', body: 'Your team tries the main flows while changes are still cheap.' },
      { title: 'Ship in slices', body: 'Each release is usable on its own, so value arrives before the last feature does.' },
      { title: 'Migrate with care', body: 'Existing data is moved with a repeatable script and checked against the source.' },
    ],
    handover: ['Source code and database schema', 'Automated tests and deployment setup', 'Architecture notes for the next engineer', 'Migration scripts and a user guide'],
    faqs: [
      { question: 'Should we buy instead of build?', answer: 'If a mature product covers your process with light configuration, buy it. Build when the way you work is the advantage, or when stitching products together costs more than one system.' },
      { question: 'How do you control scope?', answer: 'We agree the smallest useful release first, then order the rest by value. New requests join that list and you decide what moves.' },
      { question: 'What about ownership of the code?', answer: 'Ownership, licensing and handover terms are written into the agreement before work starts. Ask about them in the first conversation.' },
    ],
    related: ['web-application-development', 'saas-development', 'business-process-automation'],
    ask: { title: 'Which spreadsheet can you not lose?', body: 'Tell us what it holds, who depends on it and where it breaks.' },
  },
  {
    slug: 'web-application-development',
    name: 'Custom web applications',
    summary: 'Portals and apps that are fast, accessible and clear.',
    metaTitle: 'Custom web application development',
    metaDescription:
      'Web application development for customer portals, dashboards and tools: responsive, keyboard accessible, performance budgeted and built to last.',
    headline: 'Web applications people can use on a bad connection',
    intro:
      'Customer portals, partner dashboards and operational tools, built for phones and desktops, keyboards and screen readers.',
    problem: {
      title: 'Where web apps usually disappoint',
      lede: 'A portal can demo well and still frustrate the people who rely on it. These are engineering decisions.',
      today: ['Slow first load', 'Forms that lose what was typed', 'Tables that cannot be read on a phone'],
      after: ['A performance budget set at the start', 'Errors that say what to do next', 'Layouts designed for small screens'],
    },
    builds: {
      title: 'What we hold each screen to',
      items: [
        { title: 'Speed', body: 'Server rendering first. JavaScript only where interaction needs it.' },
        { title: 'Accessibility', body: 'Built to WCAG 2.2 AA, tested by keyboard and tooling.' },
        { title: 'Every state', body: 'Loading, empty, error and success are all designed.' },
        { title: 'Responsive layouts', body: 'Small screens get their own arrangement.' },
      ],
    },
    example: {
      title: 'Check it on this website',
      lead: 'We built it to the same standard. You can try each of these now.',
      items: [
        { title: 'Press Tab', body: 'The first stop is a link that skips the menu, and you can always see where you are.' },
        { title: 'Send the contact form empty', body: 'It says what is missing, takes you to the first gap and keeps what you typed.' },
        { title: 'Turn JavaScript off', body: 'Every page still reads, and the form still checks what you enter.' },
        { title: 'Open it on a phone', body: 'The layout is rearranged for the small screen instead of shrunk to fit it.' },
      ],
    },
    steps: [
      { title: 'Name the users and tasks', body: 'We list who signs in and the few things each of them must be able to do well.' },
      { title: 'Design the flows', body: 'Screens and states are worked through with real content before build.' },
      { title: 'Build and measure', body: 'Performance and accessibility checks run during development, so problems surface early.' },
      { title: 'Launch and watch', body: 'Error reporting and field performance data show what real visitors experience.' },
    ],
    handover: ['The application and its source', 'Component library used by the screens', 'Deployment pipeline and environments', 'Accessibility and performance notes'],
    faqs: [
      { question: 'Web app or native mobile app?', answer: 'A web app reaches every device with one codebase and no app store. Native earns its cost when you need offline depth, background work or specific device hardware.' },
      { question: 'Which technology do you use?', answer: 'Our default is TypeScript with React and Next.js. If your team already runs something else, we weigh fitting in against switching.' },
      { question: 'Can you take over an existing application?', answer: 'Yes, after a code review. We report what is sound, what is risky and what we would change first.' },
    ],
    related: ['custom-software-development', 'saas-development', 'technical-consulting'],
    ask: { title: 'Who has to use it, and on what?', body: 'Tell us who signs in and the few things they must be able to do well.' },
  },
  {
    slug: 'business-process-automation',
    name: 'Business process automation',
    summary: 'Approvals, routing and records without manual chasing.',
    metaTitle: 'Business process automation services',
    metaDescription:
      'Replace email chains and spreadsheet trackers with governed workflows: clear owners, approval rules, deadlines, notifications and an audit trail.',
    headline: 'Take the chasing out of your approvals and handoffs',
    intro:
      'Onboarding, purchasing, quoting and compliance checks often run on memory and reminders. We turn them into workflows with owners, rules and a record.',
    problem: {
      title: 'A process nobody can see',
      lede: 'Writing the process down often removes work on its own, before any software is built.',
      today: ['Work moves by email and has no status', 'Finding it means asking someone', 'Reasons for approval sit in inboxes'],
      after: ['Each request has an owner and a step', 'Anyone with access can see where it is', 'Decisions are recorded with their reason'],
    },
    builds: {
      title: 'What a governed workflow includes',
      items: [
        { title: 'One place to submit', body: 'The form asks for what the next person needs.' },
        { title: 'Routing rules', body: 'Amount, type or region decides who acts, visibly.' },
        { title: 'Deadlines and escalation', body: 'Stalled items are raised to a named person automatically.' },
        { title: 'Audit trail', body: 'Each decision is stored with who, when and on what information.' },
      ],
    },
    example: {
      title: 'One purchase request, before and after',
      lead: 'An example. The same decisions are made; the waiting and retyping are gone.',
      before: ['Ask a manager in chat', 'Email a quote to finance', 'Finance retypes it into a tracker', 'Chase the second approver', 'Search inboxes at audit time'],
      after: ['Submit one form', 'It goes to the right approver by amount', 'A person approves or rejects, with a reason', 'It is recorded and everyone is told'],
    },
    steps: [
      { title: 'Write the process down', body: 'We map each step, decision and exception with the people who own them.' },
      { title: 'Remove before automating', body: 'Steps that add no check or information are dropped.' },
      { title: 'Build the workflow', body: 'On a platform you already pay for if it fits, or as custom software if it does not.' },
      { title: 'Review the numbers', body: 'After launch we compare cycle time and rework with the baseline you agreed.' },
    ],
    handover: ['The written process map', 'The configured or custom workflow', 'Rules your team can change without a developer where practical', 'Reporting on volume, cycle time and exceptions'],
    faqs: [
      { question: 'Do you use no-code platforms?', answer: 'Where they suit the job. They are a sensible choice for simple routing. We move to code when rules, volume, testing or cost call for it.' },
      { question: 'Which process should we start with?', answer: 'A frequent one with clear rules and an owner who wants it fixed. Proving one well makes the next easier to justify.' },
      { question: 'Will staff have to change how they work?', answer: 'A little. We involve them during mapping and keep the tools they already use for notifications where we can.' },
    ],
    related: ['ai-automation', 'custom-software-development', 'technical-consulting'],
    ask: { title: 'Which approval do you chase most?', body: 'Tell us who asks, who decides and where it gets stuck.' },
  },
  {
    slug: 'ai-integrations',
    name: 'AI integrations and intelligent workflows',
    summary: 'Model features inside the tools your team already uses.',
    metaTitle: 'AI integration services',
    metaDescription:
      'Add AI search, drafting, summaries and classification to your existing software, with access controls, cost limits, fallbacks and monitoring.',
    headline: 'Add AI to the software you already run',
    intro:
      'Search across your own documents, draft replies in your help desk, summarise long records in your CRM. We connect models to your systems without replacing them.',
    problem: {
      title: 'A chat window in another tab is not an integration',
      lede: 'An integration puts the feature where the work happens and sends only what the task needs.',
      today: ['Text is copied into an assistant and back', 'Sensitive data leaves through a browser', 'Nobody can check what was sent'],
      after: ['The feature sits where the work happens', 'Only what the task needs is sent', 'A record is kept'],
    },
    builds: {
      title: 'What the integration layer does',
      items: [
        { title: 'Access control', body: 'The model sees only what the signed-in person may see.' },
        { title: 'Grounding', body: 'Answers come from your sources and cite them, so they can be checked.' },
        { title: 'Cost and rate limits', body: 'Usage metered per feature, with ceilings that stop a runaway bill.' },
        { title: 'Fallbacks', body: 'If a provider fails, the feature degrades to something useful and says so.' },
      ],
    },
    example: {
      title: 'One support reply, before and after',
      lead: 'An example. The same person sends it; the copying between tabs is gone.',
      before: ['Copy the customer’s message into an assistant', 'Explain the policy from memory', 'Copy the answer back', 'Check it against the real policy, if there is time'],
      after: ['Open the ticket as usual', 'A draft is waiting, with its sources beside it', 'Only what the reply needs was sent to the model', 'A person edits it and sends it'],
    },
    steps: [
      { title: 'Pick the moment', body: 'We find the step where a person loses the most time reading or writing.' },
      { title: 'Check the data', body: 'We confirm what may be sent to which provider, and what must stay put.' },
      { title: 'Prototype with real records', body: 'Quality is judged on your material before the interface is built.' },
      { title: 'Ship and monitor', body: 'Usage, cost and user corrections are tracked from the first day.' },
    ],
    handover: ['The integration service and connectors', 'Configuration for models, limits and prompts', 'A record of what data goes where', 'Usage and cost monitoring'],
    faqs: [
      { question: 'Will our data be used to train models?', answer: 'That depends on the provider and plan. We check the current terms with you and choose options that exclude training where that matters.' },
      { question: 'Can we keep data in a specific region?', answer: 'Often, depending on the provider and model. It is a scoping question we settle before design.' },
      { question: 'What if a better model appears?', answer: 'The model sits behind one interface and is tested against saved examples, so changing it is a measured step rather than a rebuild.' },
    ],
    related: ['ai-agent-development', 'ai-automation', 'saas-development'],
    ask: { title: 'Where would a draft save the most time?', body: 'Tell us which tool your team has open all day and what they copy out of it.' },
  },
  {
    slug: 'saas-development',
    name: 'SaaS product development',
    summary: 'Multi-tenant products from first release to operation.',
    metaTitle: 'SaaS product development company',
    metaDescription:
      'SaaS development for founders and product teams: tenant isolation, roles, billing, observability and a release process that stays safe as you grow.',
    headline: 'Build the SaaS foundations once, properly',
    intro:
      'We work with founders and product teams to ship a first release that customers can pay for and that will not need rebuilding when more of them arrive.',
    problem: {
      title: 'What a prototype leaves out',
      lede: 'Getting a demo working is quick. The parts that keep customers take deliberate work.',
      today: ['Customer data is only loosely separated', 'Failed payments are handled by hand', 'Customers report breakage first'],
      after: ['Each tenant is isolated and tested', 'Billing states are handled', 'You see errors before the email arrives'],
    },
    builds: {
      title: 'The parts every product needs',
      items: [
        { title: 'Tenant isolation', body: 'Customer data separated by design, checked by tests.' },
        { title: 'Accounts and roles', body: 'Sign-in, invitations, permissions and admin screens.' },
        { title: 'Billing', body: 'Plans, trials, upgrades and failed payments, through an established provider.' },
        { title: 'Observability', body: 'Errors, performance and usage, per customer.' },
      ],
    },
    example: {
      title: 'One new customer, before and after',
      lead: 'An example. What the foundations do on an ordinary day.',
      before: ['Someone creates the account by hand', 'Settings are copied from the last customer', 'Invoices are sent one at a time', 'A failed card is noticed weeks later'],
      after: ['The customer signs up and starts a trial', 'They get their own space, separate from everyone else’s', 'They invite their team and set the roles', 'The payment provider bills them, and a failed payment is raised at once'],
    },
    steps: [
      { title: 'Cut the first release', body: 'We reduce the idea to the smallest product someone would pay for.' },
      { title: 'Lay the foundations', body: 'Tenancy, sign-in, deployment and error reporting come first.' },
      { title: 'Release often', body: 'Small, reversible releases behind feature flags where useful.' },
      { title: 'Operate and learn', body: 'Real usage sets the next priorities.' },
    ],
    handover: ['Product source code and infrastructure setup', 'Tests including tenant isolation', 'Release and incident procedures', 'A list of deferred decisions and when to revisit them'],
    faqs: [
      { question: 'Can you work with our in-house team?', answer: 'Yes. We can build alongside your engineers in your repository, or deliver a first release and hand it over.' },
      { question: 'Do you take equity instead of fees?', answer: 'Raise it in the first conversation. Commercial terms are agreed in writing for each engagement.' },
      { question: 'How do you plan for scale?', answer: 'We design so that the likely bottlenecks can be addressed without a rewrite, and we avoid paying today for load you do not have.' },
    ],
    related: ['web-application-development', 'ai-integrations', 'custom-software-development'],
    ask: { title: 'What would the first customer pay for?', body: 'Tell us the idea, or what your early version cannot do yet. We will help you cut it to a first release.' },
  },
  {
    slug: 'technical-consulting',
    name: 'Digital transformation and technical consulting',
    summary: 'An honest view of what to build, buy, fix or leave.',
    metaTitle: 'Technical and digital transformation consulting',
    metaDescription:
      'Technology consulting from engineers: process and system reviews, AI readiness, architecture advice and a prioritised plan you can act on.',
    headline: 'Decide what to change before you pay to change it',
    intro:
      'We review how your processes and systems work, then give you a ranked plan with the trade-offs written down, including the things we would leave alone.',
    problem: {
      title: 'Expensive decisions made in a hurry',
      lede: 'A short review is cheaper than the wrong build.',
      today: ['A platform chosen after a sales demo', 'An AI project started because a competitor mentioned one', 'A rewrite begun before anyone lists what the old system does'],
      then: 'Afterwards',
      after: ['A ranked list of what to change', 'Trade-offs written down', 'Including what to leave alone'],
    },
    builds: {
      title: 'What a review can cover',
      items: [
        { title: 'Process review', body: 'Where time goes, where errors enter, where software helps.' },
        { title: 'System and code review', body: 'Architecture, security basics, maintainability and the risk of standing still.' },
        { title: 'AI suitability', body: 'What suits a model, a plain rule or a person.' },
        { title: 'Build or buy', body: 'Options compared on total cost, fit, lock-in and the skills to run them.' },
      ],
    },
    example: {
      title: 'What a ranked answer looks like',
      lead: 'An example. Yours comes with the costs, the risks and the reasons.',
      items: [
        { title: 'Fix: stock counts', body: 'Two spreadsheets disagree because nobody owns them. Name an owner before buying anything.' },
        { title: 'Buy: expense claims', body: 'A mature product covers it with light configuration.' },
        { title: 'Build: job scheduling', body: 'The way you schedule is the advantage, and stitching products together would cost more.' },
        { title: 'Leave: the monthly report', body: 'It works. Changing it would save nobody any time.' },
      ],
    },
    steps: [
      { title: 'Frame the question', body: 'We agree the decision the review has to support.' },
      { title: 'Gather evidence', body: 'Interviews, system access, sample data and, where relevant, the code.' },
      { title: 'Report plainly', body: 'Findings, options, costs and risks in language your whole leadership team can follow.' },
      { title: 'Support the choice', body: 'We can help you act on it, or brief whoever will.' },
    ],
    handover: ['A written assessment', 'A prioritised roadmap with trade-offs', 'Architecture sketches for the recommended route', 'Open questions and how to answer them'],
    faqs: [
      { question: 'Do we have to hire you to build afterwards?', answer: 'No. The assessment is written to be usable by your own team or another supplier.' },
      { question: 'What access do you need?', answer: 'The people who do the work, and read-only access to the systems in question. Confidentiality terms can be agreed before anything is shared.' },
      { question: 'Is this only about AI?', answer: 'No. Many findings are about data, ownership and process. AI is one option among several.' },
    ],
    related: ['business-process-automation', 'custom-software-development', 'ai-agent-development'],
    ask: { title: 'What are you about to decide?', body: 'Tell us the decision and when it is due. We will say what we would need to see.' },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** The one way services are grouped: in the menu, on the services page and in the footer. Every service is in one group. */
export const serviceGroups = [
  { id: 'ai', title: 'Agents and automation', lead: 'Work that involves reading, deciding and passing things on.', slugs: ['ai-agent-development', 'ai-automation', 'business-process-automation', 'ai-integrations'] },
  { id: 'software', title: 'Software and products', lead: 'A system that does not exist yet.', slugs: ['custom-software-development', 'web-application-development', 'saas-development'] },
  { id: 'advice', title: 'Advice before you build', lead: 'When the question is what to do at all.', slugs: ['technical-consulting'] },
].map(({ slugs, ...group }) => ({ ...group, services: slugs.flatMap((slug) => getService(slug) ?? []) }));
