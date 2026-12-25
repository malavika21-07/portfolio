export type ProjectCategory = 'all' | 'engineering' | 'concepts';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  category: Exclude<ProjectCategory, 'all'>;
  summary: string;
  details: string[];
  note?: string;
  technologies: string[];
  hasRepository: boolean;
  repositoryUrl?: string;
  actionLabel: string;
  image: string;
  imageAlt: string;
  fallbackTone: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface JourneyItem {
  period: string;
  title: string;
  subtitle: string;
}

export const PROFILE = {
  name: 'Malavika Santhosh Kumar',
  shortRole: 'B.Tech CSE · College of Engineering, Karunagappally',
  heroHeadlinePrefix: 'Exploring ideas through',
  heroHeadlineItalic: 'curiosity',
  heroHeadlineSuffix: '& code.',
  heroIntro:
    'An aspiring software developer currently pursuing B.Tech in Computer Science and Engineering. I enjoy exploring ideas through code, building practical projects and learning how technology can solve real problems.',
  heroImage: '/assets/aistudio/Picsart_26-01-07_21-42-26-621__1__84f65e7c.jpg',
  heroImageAlt: 'Portrait of Malavika Santhosh Kumar smiling outdoors near greenery',
  aboutLead:
    "I'm a second-year (S4) B.Tech Computer Science and Engineering student at the College of Engineering, Karunagappally, graduating in 2029. I'm building my foundation in programming, object-oriented concepts, data structures and software development through coursework, experiments and project work. I'm looking for an internship where I can learn from a team, contribute with curiosity and turn what I learn into useful software.",
  email: 'malavikaa211007@gmail.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://www.linkedin.com',
  quickFacts: [
    { label: 'Program', value: 'S4 B.Tech CSE' },
    { label: 'Institution', value: 'CE Karunagappally' },
    { label: 'Graduation', value: 'Class of 2029' },
    { label: 'Availability', value: 'Open to Internships' },
  ],
  aboutHighlights: [
    {
      label: 'Coursework focus',
      value: 'Programming fundamentals, data structures, algorithms, and object-oriented design.',
    },
    {
      label: 'Hands-on learning',
      value: 'Experimental prototypes in computer vision, software repositories, and UI design.',
    },
    {
      label: 'Looking ahead',
      value: 'An internship opportunity to collaborate with experienced engineers and ship useful software.',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'movement-monitoring',
    index: '01',
    title: 'Movement Monitoring & Alert Prototype',
    kicker: 'Python · Computer Vision',
    category: 'engineering',
    summary:
      'A webcam-based experimental prototype exploring motion analysis and alerts for sustained rhythmic movement using computer-vision techniques. It is a safety-awareness experiment, not a medical diagnostic tool.',
    details: [
      'Uses webcam video streams to observe motion patterns over time through computer-vision frame analysis.',
      'Explores threshold-based detection and alert logic specifically for sustained rhythmic movement scenarios.',
      'Built as an educational safety-awareness experiment using Python, OpenCV, and NumPy array processing.',
    ],
    note: 'Safety-awareness experiment only — not intended as a medical diagnostic tool.',
    technologies: ['Python', 'OpenCV', 'NumPy'],
    hasRepository: true,
    actionLabel: 'View repository',
    image: '/src/assets/images/project_movement_monitor_1798187486622.jpg',
    imageAlt:
      'Minimalist technical illustration of silver and cobalt blue motion trajectory curves against a dark slate grid',
    fallbackTone: 'from-slate-800 to-slate-950',
  },
  {
    id: 'eventopia',
    index: '02',
    title: 'EVENTOPIA',
    kicker: 'Web development · Team project',
    category: 'engineering',
    summary:
      'A project repository connected to event-focused software exploration. Visit the repository for the implementation, source code and current project details.',
    details: [
      'Collaborative team software project centered around event-focused workflows and web development.',
      'Maintained in GitHub as a shared codebase to practice version control, collaboration, and iterative project structure.',
      'Source code, implementation choices, and ongoing updates live directly in the project repository.',
    ],
    technologies: ['Software project', 'GitHub'],
    hasRepository: true,
    actionLabel: 'View repository',
    image: '/src/assets/images/project_eventopia_1798187486769.jpg',
    imageAlt:
      'Contemporary concrete arched university courtyard illuminated softly at twilight and prepared for an event gathering',
    fallbackTone: 'from-slate-700 to-blue-950',
  },
  {
    id: 'pocketwise',
    index: '03',
    title: 'PocketWise — Expense Tracker',
    kicker: 'Java · Object-oriented programming',
    category: 'concepts',
    summary:
      'A personal expense-tracker project concept focused on organizing spending and presenting account information through a simple dashboard. Developed as an exploration of object-oriented programming and interface design.',
    details: [
      'Models personal spending entries, categories, and account summaries using clean object-oriented programming principles.',
      'Focuses on reducing clutter so everyday expense review stays approachable inside a calm, structured dashboard.',
      'Connects core Java concepts with thoughtful visual hierarchy and user-centered interface planning.',
    ],
    technologies: ['Java', 'OOP', 'UI design'],
    hasRepository: false,
    actionLabel: 'Read overview',
    image: '/src/assets/images/project_pocketwise_1798187487208.jpg',
    imageAlt:
      'Minimalist still life of brushed aluminum, ceramic, and deep cobalt geometric blocks arranged in ascending order beside a linen notebook',
    fallbackTone: 'from-slate-200 to-slate-300',
  },
  {
    id: 'workagain',
    index: '04',
    title: 'WorkAgain — Career Re-entry Ecosystem',
    kicker: 'Hackathon concept · Product thinking',
    category: 'concepts',
    summary:
      'A hackathon concept for supporting people returning to work after a career break through skill-building, opportunities, community support and practical resources.',
    details: [
      'Addresses the confidence and resource gap experienced by professionals re-entering the workforce after a break.',
      'Brings together guided skill-building pathways, curated opportunities, peer community support, and practical guides in one ecosystem.',
      'Shaped through rapid problem framing, hackathon ideation, and empathy-driven product thinking.',
    ],
    technologies: ['Ideation', 'Problem solving', 'Community'],
    hasRepository: false,
    actionLabel: 'Read overview',
    image: '/src/assets/images/project_workagain_1798187487647.jpg',
    imageAlt:
      'Sunlit collaborative library and studio atrium with a wide pale oak staircase rising toward bright glass windows',
    fallbackTone: 'from-slate-100 to-slate-200',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages & Foundations',
    items: [
      'C',
      'Java',
      'Python',
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
    ],
  },
  {
    title: 'Libraries & Workflow',
    items: ['OpenCV', 'NumPy', 'Git & GitHub'],
  },
  {
    title: 'Problem Solving & Craft',
    items: ['Problem Solving', 'Visual Communication'],
  },
];

export const TOOLKIT_NOTE =
  'I treat these as active learning areas and continue improving through practice and project work.';

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    period: '2025–2029',
    title: 'B.Tech — Computer Science & Engineering',
    subtitle: 'College of Engineering, Karunagappally',
  },
  {
    period: '2026',
    title: 'VISTA 2026 — Ambassador shortlist',
    subtitle:
      'Shortlisted for the ambassador role; interested in student outreach and event publicity.',
  },
  {
    period: 'Ongoing',
    title: 'Hackathons & project exploration',
    subtitle:
      'Exploring problem statements, rapid ideation and collaborative project development.',
  },
];
