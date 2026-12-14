// EDIT THIS FILE to put your own details on the home page.
// Anything marked sample: true shows a "Sample" tag. Delete that line once it is real.
const DATA = {
  email: 'deepaksingh586ds@gmail.com',
  github: 'https://github.com/deepaksingh555',
  linkedin: '',   // paste your profile link to show a LinkedIn button
  resume: '',     // e.g. 'resume.pdf' to show a Resume button

  skills: {
    'Languages': ['PHP', 'JavaScript', 'TypeScript', 'Python', 'Java', 'C++'],
    'Web': ['Node.js', 'HTML', 'CSS'],
    'Data': ['SQL', 'NoSQL']
  },

  experience: [
    { when: 'Graduated', title: 'B.Tech', place: 'Dr. A. P. J. Abdul Kalam Technical University (AKTU)', text: 'Computer Science.' },
    { when: 'After B.Tech', title: 'Freelancer', place: 'Backend software engineer',
      text: 'Building backend systems with PHP on cloud servers.' }
  ],

  // type is used by the filter buttons: 'web', 'backend' or 'tool'
  projects: [
    { name: 'Online store API', type: 'backend', stack: ['PHP', 'SQL'], link: '', sample: true,
      text: 'Products, carts and orders behind a REST API with login.' },
    { name: 'Blog platform', type: 'web', stack: ['PHP', 'HTML', 'CSS'], link: '', sample: true,
      text: 'Writers publish posts and readers comment on them.' },
    { name: 'Chat server', type: 'backend', stack: ['Node.js', 'NoSQL'], link: '', sample: true,
      text: 'Live messages between users, with history saved.' },
    { name: 'Expense tracker', type: 'web', stack: ['JavaScript'], link: '', sample: true,
      text: 'Records spending and totals it by month.' },
    { name: 'Log analyser', type: 'tool', stack: ['Python'], link: '', sample: true,
      text: 'Reads server logs and lists the most frequent errors.' },
    { name: 'Backup script', type: 'tool', stack: ['Python', 'SQL'], link: '', sample: true,
      text: 'Copies a database every night and removes old copies.' }
  ]
};
