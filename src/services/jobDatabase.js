import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  APPLICATIONS: '@BusinessConnect:jobApplications',
};

// Sample job listings
export const SAMPLE_JOBS = [
  {
    id: 'job1',
    title: 'Junior Software Developer',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Develop and maintain web/mobile applications supporting academic systems.',
    requirements: 'IT/Computer Science qualification\nKnowledge of Node.js, React\nBasic database knowledge',
    postedDate: '2026-04-01',
  },
  {
    id: 'job2',
    title: 'IT Support Technician',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Provide technical support to staff and students, troubleshoot hardware/software issues.',
    requirements: 'Diploma in IT\nExperience with troubleshooting and networking\nStrong communication skills',
    postedDate: '2026-04-05',
  },
  {
    id: 'job3',
    title: 'Web Developer',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Design and maintain DUT websites and internal systems.',
    requirements: 'HTML, CSS, JavaScript\nExperience with CMS or frameworks\nPortfolio required',
    postedDate: '2026-04-10',
  },
  {
    id: 'job4',
    title: 'Data Capturer / Administrator',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Capture, manage, and maintain academic and administrative data.',
    requirements: 'Basic computer literacy\nAttention to detail\nExcel knowledge',
    postedDate: '2026-04-08',
  },
  {
    id: 'job5',
    title: 'Mobile App Developer (Expo / React Native)',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Build and maintain mobile applications for student services.',
    requirements: 'React Native / Expo\nAPI integration\nAdvantage: Supabase',
    postedDate: '2026-04-12',
  },
  {
    id: 'job6',
    title: 'Network Administrator',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Manage campus network infrastructure and security.',
    requirements: 'Networking certification (CCNA advantage)\nExperience with routers, switches\nTroubleshooting skills',
    postedDate: '2026-04-03',
  },
  {
    id: 'job7',
    title: 'Graphic Designer / Digital Media Assistant',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Create digital content for marketing and student engagement.',
    requirements: 'Adobe Creative Suite\nCreativity and branding skills\nPortfolio required',
    postedDate: '2026-04-07',
  },
  {
    id: 'job8',
    title: 'Systems Analyst',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Analyze and improve IT systems and workflows.',
    requirements: 'IT Degree\nAnalytical thinking\nExperience with system design',
    postedDate: '2026-04-09',
  },
  {
    id: 'job9',
    title: 'Database Administrator',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Manage databases, ensure data security and performance.',
    requirements: 'SQL knowledge\nExperience with relational databases\nBackup and recovery skills',
    postedDate: '2026-04-11',
  },
  {
    id: 'job10',
    title: 'ICT Intern (Graduate Programme)',
    organization: 'Durban University of Technology',
    location: 'Durban',
    role: 'Support IT department while gaining practical experience.',
    requirements: 'Recent graduate (IT/Computer Science)\nWillingness to learn\nBasic programming knowledge',
    postedDate: '2026-04-15',
  },
];

export const getAllJobs = async () => {
  return SAMPLE_JOBS;
};

export const getJobById = async (id) => {
  return SAMPLE_JOBS.find(job => job.id === id);
};

// Submit job application
export const applyForJob = async (userId, jobId, applicationData) => {
  const existing = await AsyncStorage.getItem(STORAGE_KEYS.APPLICATIONS);
  const applications = existing ? JSON.parse(existing) : [];
  const newApplication = {
    id: Date.now().toString(),
    userId,
    jobId,
    ...applicationData,
    appliedAt: new Date().toISOString(),
    status: 'pending',
  };
  applications.push(newApplication);
  await AsyncStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
  return newApplication;
};

export const getUserApplications = async (userId) => {
  const existing = await AsyncStorage.getItem(STORAGE_KEYS.APPLICATIONS);
  const applications = existing ? JSON.parse(existing) : [];
  return applications.filter(app => app.userId === userId);
};