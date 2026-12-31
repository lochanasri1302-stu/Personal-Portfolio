// Portfolio content synced directly from Lochana Sri J's resume.

export const PROFILE = {
  name: 'Lochana Sri J',
  degree: 'B.Tech — Computer Science and Business Systems',
  shortRole: 'B.Tech CSBS · Salem, Tamil Nadu, India',
  college: 'Sona College of Technology, Salem',
  graduation: '2029',
  cgpa: '8.58',
  location: 'Salem, Tamil Nadu, India',


  email: 'lochanasri1302@gmail.com',
  emailHref: 'mailto:lochanasri1302@gmail.com',
  github: 'https://github.com/lochanasri1302-stu',
  githubLabel: 'github.com/lochanasri1302-stu',
  linkedin: 'https://linkedin.com/in/lochana-sri-j-70a682390',
  linkedinLabel: 'linkedin.com/in/lochana-sri-j-70a682390',
  summary:
    'Computer Science and Business Systems undergraduate with foundational programming knowledge in Java, C, and Python and exposure to data visualization through internship experiences. Interested in technology, data science, and analytics, with experience contributing ideas and improvement suggestions to a team-based civic-technology project. Eager to learn and contribute to practical technology projects.',
};

export const EDUCATION =
  'B.Tech, Computer Science and Business Systems — Sona College of Technology, Salem. Expected graduation: 2029 · CGPA: 8.58.';

export const CONTACT_ENDPOINT = ''; // form service URL, e.g. from Formspree
 
export const RESUME = `${import.meta.env.BASE_URL}resume.pdf`;


export const NAV = ['Home', 'Work', 'About', 'Expertise', 'Experience', 'Resume', 'Contact'];

export const DATASETS = [
  ['sales.csv', 'CSV', ['month', 'units'], [['Jan', 120], ['Feb', 164], ['Mar', 151]]],
  ['students.sql', 'SQL', ['dept', 'count'], [['CSE', 62], ['ECE', 48]]],
  ['orders.csv', 'CSV', ['city', 'qty'], [['Salem', 34], ['Erode', 27]]],
  ['marks.db', 'DB', ['sub', 'avg'], [['SQL', 78], ['Py', 84]]],
  ['visits.log', 'LOG', ['day', 'hits'], [['Mon', 90], ['Tue', 130]]],
  ['stock.xlsx', 'XLSX', ['item', 'left'], [['Pen', 40], ['Pad', 18]]],
];

export const PROJECT_CATEGORIES = ['All', 'Web', 'Data Viz', 'Analytics'];

export const PROJECTS = [
  {
    id: 'civic-issue-tracker',
    title: 'Civic Issue Reporting & Tracking Web App',
    badge: 'Team Academic Project',
    category: 'Web',

    image: `${import.meta.env.BASE_URL}images/civic-app.svg`,

    text: 'A collaborative web application enabling citizens to report local civic issues to relevant government authorities. I contributed ideas to prioritize complaints by seriousness and proposed a resolution-tracking flow so citizens can monitor issue progress.',
    highlights: [
      'Severity-based complaint prioritization for timely government action',
      'End-to-end status tracking so citizens can check resolution updates',
      'Refined project concept and UX flows with teammates',
    ],
    tech: ['HTML', 'React', 'Civic Tech'],
    github: 'https://github.com/lochanasri1302-stu',
  },
  {
    id: 'tata-powerbi-viz',
    title: 'Tata Data Visualization — Power BI Dashboard',
    badge: 'Internship Work · Tata',
    category: 'Data Viz',

    image: `${import.meta.env.BASE_URL}images/powerbi-dashboard.svg`,

    text: 'Explored business data visualization concepts and executive dashboard design using Power BI during the Tata Data Visualization Internship—focusing on turning raw datasets into clear, decision-ready visuals.',
    highlights: [
      'Designed clear KPI layouts and interactive Power BI views',
      'Practiced translating business questions into chart hierarchies',
      'Applied data visualization best practices for readability',
    ],
    tech: ['Power BI', 'Dashboards', 'Data Viz'],
    github: 'https://github.com/lochanasri1302-stu',
  },
  {
    id: 'deloitte-tableau-analytics',
    title: 'Deloitte Virtual Internship — Tableau Analytics',
    badge: 'Virtual Internship · Deloitte',
    category: 'Data Viz',

    image: `${import.meta.env.BASE_URL}images/tableau-analytics.svg`,

    text: 'Gained hands-on exposure to data visualization and dashboard creation with Tableau as part of Deloitte’s Virtual Internship, organizing multi-dimensional data into engaging, easy-to-scan analytical stories.',
    highlights: [
      'Built structured Tableau dashboards with clean visual encoding',
      'Combined comparative charts and summary metrics for clarity',
      'Focused on practical storytelling for stakeholder review',
    ],
    tech: ['Tableau', 'Visual Analytics', 'Storytelling'],
    github: 'https://github.com/lochanasri1302-stu',
  },
  {
    id: 'future-interns-ds',
    title: 'Future Interns — Data Science & Analytics',
    badge: 'Internship · Future Interns',
    category: 'Analytics',

    image: `${import.meta.env.BASE_URL}images/data-science.svg`,

    text: 'Participated in structured data science and analytics internship activities—strengthening foundational thinking in exploratory data analysis, problem framing, and Python-backed analytical workflows.',
    highlights: [
      'Practiced foundational data science and analytics workflows',
      'Explored pattern discovery and structured data interpretation',
      'Built momentum toward practical analytics projects',
    ],
    tech: ['Python', 'Data Science', 'Analytics'],
    github: 'https://github.com/lochanasri1302-stu',
  },
];

export const SKILLS = [
  ['Programming', 'Java, C, Python', ['Java', 'C', 'Python']],
  ['Data Visualization', 'Power BI, Tableau', ['Power BI', 'Tableau']],
  ['Web Foundations', 'HTML, React', ['HTML', 'React']],
  ['Areas of Interest', 'Data Science, Data Analytics, Software Development', ['Data Science', 'Data Analytics', 'Software Dev']],
];

export const INTERNSHIPS = [
  [
    'Tata — Data Visualization Internship',
    'Gained exposure to data visualization concepts and dashboard development using Power BI.',
    'Power BI',
  ],
  [
    'Deloitte — Virtual Internship',
    'Gained practical exposure to data visualization and dashboard creation using Tableau.',
    'Tableau',
  ],
  [
    'Future Interns — Data Science & Analytics Internship',
    'Participated in internship activities related to data science and analytics.',
    'Data Science',
  ],
];

export const CERTIFICATIONS = [
  ['NPTEL', 'Design Thinking: A Primer', '72%'],
  ['Google', 'Introduction to Generative AI', 'Completed'],
  ['Anthropic',  'Claude Code in Action', 'Completed'],
  ['Tata', 'GenAI Data Analytics Job Simulation', 'Completed'],
  ['Microsoft',  'Explore the analytics process that turns data into insights', 'Completed'],

  ['Microsoft',  'Get started building with Power BI', 'Completed']

];

export const LINKS = [
  ['GitHub', PROFILE.github, PROFILE.githubLabel],
  ['LinkedIn', PROFILE.linkedin, PROFILE.linkedinLabel],
  ['Email', PROFILE.emailHref, PROFILE.email],
];
