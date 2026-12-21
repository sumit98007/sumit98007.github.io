export const profile = {
  name: 'Sumit Sharma',
  role: 'Systems Analyst',
  roleTag: 'Business Workflows, Data & Enterprise Systems',
  location: 'Melbourne, VIC, Australia',
  phone: import.meta.env?.DEV ? import.meta.env.VITE_PHONE : undefined,
  email: 'cypher9981@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sumit-sharma-1498b516a/',
  github: 'https://github.com/sumit98007',
  workRights: import.meta.env?.DEV ? import.meta.env.VITE_WORK_RIGHTS : undefined,
  intro:
    'I map how teams work, find bottlenecks and build web apps and dashboards that make day-to-day decisions easier.',
  about:
    'I started building web apps for clients in Mumbai. In Melbourne, I worked on the warehouse floor while completing my Master of Information Technology at RMIT.',
  tools:
    'Today I map how production and warehouse systems connect at FLYINGPOULTRY. At Xolvit, I help turn business requirements into software and reporting tools.',
  experience: [
    {
      type: 'Enterprise • Operations',
      title: 'System Analyst',
      company: 'FLYINGPOULTRY',
      meta: 'Melbourne, VIC (Full-time, On-site) · May 2026 – Present',
      summary: 'Mapping production and warehouse workflows to support changes to business systems.',
      details: [
        [
          'Process mapping',
          'I follow work from production into the warehouse and document where information passes between platforms. These connections help the team see which steps a system change could affect.',
        ],
        [
          'Data sync at shift change',
          'I work with operators and managers to find where work slows down and where inventory records can fall out of step. Shift handovers are a key point for reconciling those records.',
        ],
        [
          'Reporting clarity',
          'I help improve the quality of the data behind warehouse reports so managers can use consistent figures when making operational decisions.',
        ],
      ],
    },
    {
      type: 'AI SaaS • Agile',
      title: 'Software Engineer (Contract)',
      company: 'Xolvit',
      highlight: ['< 30 sec', 'Analysis time at Xolvit'],
      meta: 'Melbourne, VIC (Hybrid) · Nov 2025 – Present',
      summary:
        'Helped launch PresX, an AI presentation coach, and built a dashboard for campaign partners.',
      details: [
        [
          'User stories',
          'I worked with the team to turn requirements for PresX into user stories in Jira. I followed the product through Agile delivery to launch.',
        ],
        [
          'Campaign insights',
          'I built a dashboard that lets partner companies see how students engage with their campaigns, follow trends and compare results.',
        ],
        [
          'Analysis in under 30 seconds',
          'I coordinated the flow of data between the interface and backend services to keep the screens up to date and return analysis results in under 30 seconds.',
        ],
      ],
    },
    {
      type: 'Logistics • Inventory',
      title: 'Warehouse Associate / Operations & Inventory Support',
      company: 'Riverina Fresh',
      highlight: ['100%', 'Order fulfilment'],
      meta: 'Mordialloc, VIC · Jul 2024 – May 2026',
      summary:
        'Maintained 100% order fulfilment through accurate inventory records and real-time order tracking.',
      details: [
        [
          'Inventory and logistics',
          'I kept stock records current as orders moved through the warehouse. The work connected what was happening on the floor with the information available in the inventory system.',
        ],
        [
          'Order fulfilment',
          'I tracked each order in real time and kept its status up to date as work progressed. This helped me maintain 100% order fulfilment.',
        ],
      ],
    },
    {
      type: 'Client delivery',
      title: 'Web Developer (Freelance)',
      company: 'Independent',
      meta: 'Mumbai, India · Apr 2020 – Jul 2021',
      summary: 'Worked directly with clients to build web applications around their business processes.',
      details: [
        [
          'Requirements gathering',
          'I gathered requirements by working through clients’ day-to-day tasks with them. Those conversations shaped what each custom application needed to do.',
        ],
        [
          'API connections',
          'I developed the web applications and managed their databases, hosting and third-party integrations so information could move between the services each client used.',
        ],
      ],
    },
  ],
  badges: [
    {
      badge: 'RMIT Badge',
      title: 'Master of Information Technology',
      meta: 'RMIT University, Melbourne, VIC · Feb 2024 – Dec 2025',
      details: [
        [
          'Study and operations',
          'I completed my master’s in Melbourne while working in warehouse operations at Riverina Fresh. That overlap gave me a practical view of how teams depend on accurate inventory data.',
        ],
        [
          'RMIT Switch Hackathon',
          'In January 2025, I helped build UniVibe in 24 hours. The platform brought event discovery, RSVPs and team matching together and won the People’s Choice Award.',
        ],
      ],
    },
    {
      badge: 'Mumbai Badge',
      title: 'Bachelor of Computer Science',
      meta: 'University of Mumbai, India · Aug 2019 – Jul 2023 · HD',
      details: [
        [
          'Academic result',
          'I completed my computer science degree at the University of Mumbai with a High Distinction (HD).',
        ],
        [
          'Work alongside study',
          'During my degree I also worked as a freelance web developer. I gathered requirements directly from clients, built custom applications and managed the databases and hosting behind them.',
        ],
      ],
    },
    {
      badge: 'UX Design Badge',
      title: 'Google UX Design Professional Certificate',
      meta: 'Google · Sep 2025',
      details: [
        [
          'User experience design',
          'I use a workflow as the starting point for design. For a task like joining a campus event, I look at what a student needs to know before they RSVP and how they can tell the RSVP went through.',
        ],
        [
          'Design tools',
          'I use Figma for wireframes and prototypes to show how a person moves between screens.',
        ],
        ['Credential ID', 'TWJ45PNN23A3'],
      ],
    },
    {
      badge: 'Data Analyst Badge',
      title: 'Data Analyst Virtual Experience',
      meta: 'Accenture · 2022',
      details: [
        [
          'Data analysis',
          'I completed Accenture’s virtual experience in data analysis in 2022. The connection to my work today is deciding which figures help someone answer a business question.',
        ],
        [
          'An example from Xolvit',
          'For a partner reviewing a student campaign, an overall result tells only part of the story. I built a dashboard that also shows engagement trends so partners can see how activity changes over time.',
        ],
      ],
    },
    {
      badge: 'Design Form Badge',
      title: 'The Language of Design: Form and Meaning',
      meta: 'CalArts · Jun 2021',
      details: [
        [
          'Visual communication',
          'This course explored how visual form communicates meaning. In a report or interface, size, spacing and contrast influence what people notice first.',
        ],
        [
          'How I think about dashboards',
          'I start with the question a reader wants to answer. A key figure can lead the page, with a trend beside it to show how that figure has changed.',
        ],
      ],
    },
    {
      badge: 'Hackathon Trophy',
      title: 'People’s Choice Award',
      meta: 'RMIT Switch Hackathon · Jan 2025',
      details: [
        [
          'The challenge',
          'In 24 hours, I helped create UniVibe for students who wanted to discover campus events and find people to join them.',
        ],
        [
          'The winning project',
          'UniVibe brought real-time discovery, RSVPs and team matching into a single platform. It won the People’s Choice Award at the RMIT Switch Hackathon in January 2025.',
        ],
      ],
    },
  ],
  skills: [
    {
      score: 95,
      title: 'Systems & Business Analysis',
      summary:
        'Requirements gathering · Process & workflow mapping · Data mapping · Inventory reconciliation · Stakeholder collaboration · User stories & Jira Agile',
      details: [
        [
          'Requirements and user stories',
          'I work with the people who use a system to understand what they need. At Xolvit, I translated requirements for PresX into user stories in Jira.',
        ],
        [
          'Process and data mapping',
          'At FLYINGPOULTRY, I trace how production and warehouse teams pass information between platforms. Mapping the handoffs helps identify which parts of the process depend on the same records.',
        ],
        [
          'Inventory reconciliation',
          'I work with operational staff and managers to keep inventory data consistent across shift changes and identify where discrepancies can arise.',
        ],
      ],
    },
    {
      score: 90,
      title: 'Business & Reporting Tools',
      summary:
        'Pronto Xi · Ordermentum · OptimoRoute · Power BI · KPI dashboards & data visualisation · Figma (wireframing & prototyping)',
      details: [
        [
          'Orders, stock and delivery',
          'I’m familiar with Pronto Xi, Ordermentum and OptimoRoute. They span three connected parts of an operation, from taking orders and managing stock to planning deliveries.',
        ],
        [
          'Power BI and KPI dashboards',
          'My reporting work focuses on making results and trends easy to read together. At Xolvit, I built a dashboard for partners to review student campaign performance and engagement.',
        ],
        [
          'Figma',
          'Wireframes help me lay out the information a user needs at each step. A prototype connects those screens so the flow can be reviewed before development.',
        ],
      ],
    },
    {
      score: 80,
      title: 'Technical Fluency',
      meta: 'Working knowledge',
      summary:
        'SQL & NoSQL databases · RESTful APIs · AWS · React · Next.js · TypeScript · Node.js · Java · Swift · Git · Docker · CI/CD',
      details: [
        [
          'Data and integration',
          'I use my knowledge of SQL and NoSQL databases and RESTful APIs to trace how information gets from storage to a screen. At Xolvit, I coordinated data flows between the interface and backend services.',
        ],
        [
          'Application development',
          'My working knowledge covers React, Next.js and TypeScript for web interfaces, Node.js and Java for application logic, and Swift for mobile development.',
        ],
        [
          'Delivery and infrastructure',
          'I’m familiar with version control in Git, containers in Docker, cloud infrastructure on AWS and continuous integration and delivery (CI/CD).',
        ],
      ],
    },
  ],
  repositories: [
    {
      name: 'Myki ticketing database',
      description:
        'Entity relationships, SQL tables and stored procedures for a transport ticketing system.',
      url: 'https://github.com/sumit98007/MykiTicketingSystem',
    },
    {
      name: 'Alpha · Chrome extension',
      description:
        'A browser tool for drafting and reviewing AI prompts, with a Fastify backend and automated tests.',
      url: 'https://github.com/sumit98007/Alpha',
    },
  ],
  // Add public HTTPS addresses as each project becomes available.
  projects: [
    {
      id: 150,
      name: 'TruCor',
      slug: 'trucor',
      githubUrl: '',
      liveUrl: '',
      tone: '#c7acff',
      type: 'Compliance • Workflows',
      title: 'TruCor Safety & Compliance Platform',
      meta: 'In development',
      summary: 'Safety workflows, audit records and compliance reporting.',
      details: [
        [
          'The problem',
          'When a team reviews a safety activity, it needs to know what happened and where to find the supporting record. That link matters again when the team prepares an audit or report.',
        ],
        [
          'What I’m designing',
          'I’m designing TruCor around the path from a safety task to its audit record. The aim is to let teams follow that path in either direction, from the work to the record or from a report back to the activity.',
        ],
        [
          'Reporting goal',
          'The platform is intended to help teams use the records they already keep for Chain of Responsibility (CoR) reporting.',
        ],
      ],
    },
    {
      id: 6,
      name: 'Phase',
      slug: 'phase',
      liveLabel: 'App Store',
      githubUrl: '',
      liveUrl: '',
      tone: '#ffab76',
      type: 'Mobile • Cloud',
      title: 'Phase Fitness App',
      meta: 'Awaiting App Store release',
      summary: 'Mobile fitness with local storage and cloud services.',
      details: [
        [
          'The mobile experience',
          'I built Phase to keep fitness tasks easy to follow on a small screen. My focus was on making the next step clear as someone moves through the app.',
        ],
        [
          'On the device and in the cloud',
          'I used local storage for information the app keeps on the phone and connected it to cloud services for remote operations. The design challenge was to keep those two ways of handling data consistent for the person using the app.',
        ],
      ],
    },
    {
      id: 94,
      name: 'Ace-It',
      slug: 'ace-it',
      githubUrl: '',
      liveUrl: '',
      tone: '#e69ecf',
      type: 'Productivity • Sync',
      title: 'Ace-It Productivity Platform',
      meta: 'Completed',
      summary: 'A task manager that keeps work in sync across sessions.',
      details: [
        [
          'Picking up where you left off',
          'Imagine updating a task just before you finish work. When you open the list the next morning, you need to see the change you made yesterday without having to reconstruct it from memory.',
        ],
        [
          'What I built',
          'I developed Ace-It to keep each task and its associated data in sync between sessions. The key detail is that a returning user needs both the right list of tasks and the latest information inside each one.',
        ],
      ],
    },
    {
      id: 25,
      name: 'UniVibe',
      slug: 'univibe',
      githubUrl: '',
      liveUrl: '',
      tone: '#ffda79',
      award: 'People’s Choice Award',
      highlight: ['People’s Choice', 'RMIT Switch Hackathon'],
      type: 'Events • Hackathon',
      title: 'UniVibe Student Event Platform',
      meta: 'People’s Choice Award · RMIT Switch Hackathon · Jan 2025',
      summary: 'Campus events, RSVPs and team matching in real time.',
      details: [
        [
          'The student problem',
          'Finding a campus event is only the first step. For an event that requires a team, a student may be ready to join but still need people to participate with.',
        ],
        [
          'What I built in 24 hours',
          'I brought real-time event discovery, RSVPs and team matching into one platform. Students could find an event, confirm they were going and look for teammates in the same place.',
        ],
        [
          'Hackathon result',
          'UniVibe won the People’s Choice Award at the RMIT Switch Hackathon in January 2025.',
        ],
      ],
    },
  ],
}
