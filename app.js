/**
 * EduToolsHub Core Application JavaScript
 * High-performance, vanilla JavaScript engine.
 * Supports 12 tools, dynamic lists, localStorage saving, Undo/Redo,
 * sizing customizers, 15+ template themes, Urdu presets, and pdf/img exports.
 */

// Global State
let activeToolId = null;
let activeTab = 'inputs'; // 'inputs' or 'design'
let activeDraftId = null;
let currentZoom = 100;
let historyStack = [];
let historyIndex = -1;
const MAX_HISTORY = 20;

// Color theme presets
const THEME_PRESETS = {
  blue: { primary: '#2563eb', secondary: '#1e3a8a', bg: '#eff6ff', border: '#bfdbfe' },
  green: { primary: '#059669', secondary: '#064e3b', bg: '#ecfdf5', border: '#a7f3d0' },
  golden: { primary: '#d97706', secondary: '#78350f', bg: '#fffbeb', border: '#fde68a' },
  dark: { primary: '#0f172a', secondary: '#334155', bg: '#f1f5f9', border: '#cbd5e1' },
  purple: { primary: '#7c3aed', secondary: '#4c1d95', bg: '#f5f3ff', border: '#ddd6fe' },
  black: { primary: '#1e293b', secondary: '#000000', bg: '#f8fafc', border: '#e2e8f0' }
};

// Size Presets
const SIZE_PRESETS = {
  recommended: { fontSize: 14, margin: 46, logoSize: 86, padding: 8, lineHeight: 1.5, watermark: 0.1 },
  default: { fontSize: 13, margin: 40, logoSize: 78, padding: 6, lineHeight: 1.4, watermark: 0.08 }
};

// Active Document Size Configuration
let docSizeSettings = {
  size: 'a4',
  orientation: 'portrait',
  fontSize: 13,
  margin: 40,
  logoSize: 78,
  padding: 6,
  lineHeight: 1.4,
  watermark: 0.08,
  theme: 'blue',
  template: 'modern'
};

// Tool Definitions with complete Default Data
const TOOLS = {
  cv: {
    title: 'CV Maker',
    icon: 'file-text',
    category: 'student',
    description: 'Professional A4 job cv maker for graduates and professionals.',
    defaultData: {
      fullName: 'John Doe',
      title: 'Full Stack Software Engineer',
      phone: '+92 300 1234567',
      email: 'johndoe@gmail.com',
      website: 'johndoe.dev',
      linkedIn: 'linkedin.com/in/johndoe',
      city: 'Lahore',
      address: 'Model Town, Block C',
      summary: 'Passionate computer science graduate with 2+ years of experience in React, Node.js, and cloud application design. Skilled in building modular full-stack SaaS interfaces.',
      profilePhoto: '',
      education: [
        { id: 1, degree: 'BS Computer Science', institute: 'University of Punjab', date: '2022 - 2026', details: 'CGPA: 3.82/4.00. Specialized in software design.' }
      ],
      experience: [
        { id: 1, role: 'Junior Web Developer', company: 'TechSolutions Ltd', date: '2024 - Present', details: 'Built interactive student dashboard applications. Optimized UI/UX rendering performance by 25%.' }
      ],
      skills: [
        { id: 1, name: 'HTML5, CSS3, Tailwind CSS' },
        { id: 2, name: 'React.js, JavaScript, TypeScript' },
        { id: 3, name: 'Node.js, Express, REST APIs' }
      ],
      projects: [
        { id: 1, name: 'EduToolsHub Web Application', tech: 'Vanilla JS, CSS3, html2canvas', details: 'Designed a free templates and academic documents generator.' }
      ],
      languages: [
        { id: 1, name: 'English (Fluent)' },
        { id: 2, name: 'Urdu (Native)' }
      ],
      achievements: [
        { id: 1, name: '1st Place in University Hackathon 2025' }
      ],
      references: [
        { id: 1, text: 'Available upon request.' }
      ]
    },
    templateList: ['modern', 'classic', 'minimal', 'print_friendly']
  },

  question_paper: {
    title: 'Question Paper Maker',
    icon: 'file-edit',
    category: 'exam',
    description: 'Create A4 exam question papers with MCQs and short sections.',
    defaultData: {
      instituteName: 'Quaid-e-Azam Academy Lahore',
      examTitle: 'First Term Examination 2026',
      className: 'Class 10th',
      subjectName: 'Computer Science',
      timeAllowed: '2 Hours 30 Mins',
      totalMarks: '75',
      examDate: '2026-07-15',
      teacherName: 'Prof. Bilal Ahmed',
      instructions: '1. All questions are compulsory.\n2. Do not write anything on the question paper.\n3. Keep writing clean.',
      logo: '',
      mcqs: [
        { id: 1, question: 'Which programming language is known as the language of the web?', marks: '2' },
        { id: 2, question: 'What does CSS stand for?', marks: '2' }
      ],
      shortQuestions: [
        { id: 1, question: 'Define Local Storage and its benefits.', marks: '5' },
        { id: 2, question: 'What is the purpose of media queries in responsive design?', marks: '5' }
      ],
      longQuestions: [
        { id: 1, question: 'Explain the difference between client-side rendering and server-side rendering in detail.', marks: '10' }
      ],
      fillBlanks: [
        { id: 1, question: 'Vite uses _________ as its module builder.', marks: '1' }
      ],
      trueFalse: [
        { id: 1, question: 'React can only run in server-side environments.', answer: 'False', marks: '1' }
      ]
    },
    templateList: ['modern', 'classic', 'urdu_school', 'print_friendly']
  },

  mcq_paper: {
    title: 'MCQs Paper Maker',
    icon: 'list-todo',
    category: 'exam',
    description: 'Generate neat OMR or multiple-choice sheets with options key.',
    defaultData: {
      instituteName: 'Superior College Rawalpindi',
      examTitle: 'Surprise Test - Chemistry',
      className: 'Class 12 (FSc)',
      subjectName: 'Organic Chemistry',
      timeAllowed: '45 Minutes',
      totalMarks: '20',
      logo: '',
      mcqs: [
        { id: 1, question: 'Which of the following is the simplest alkane?', optA: 'Methane', optB: 'Ethane', optC: 'Propane', optD: 'Butane', correct: 'A', marks: '1' },
        { id: 2, question: 'What is the hybridization of carbon in benzene?', optA: 'sp', optB: 'sp2', optC: 'sp3', optD: 'dsp2', correct: 'B', marks: '1' },
        { id: 3, question: 'The functional group of aldehydes is:', optA: '-OH', optB: '-COOH', optC: '-CHO', optD: '-CO-', correct: 'C', marks: '1' }
      ],
      showAnswerKey: true
    },
    templateList: ['modern', 'classic', 'urdu_college', 'print_friendly']
  },

  assignment_cover: {
    title: 'Assignment Cover Page',
    icon: 'book-open',
    category: 'student',
    description: 'Design elegant first pages for assignments, essays, and files.',
    defaultData: {
      instituteName: 'National University of Sciences & Technology',
      assignmentTitle: 'Impact of Machine Learning on Educational Assessment',
      subjectName: 'CS-402: Artificial Intelligence',
      submittedTo: 'Dr. Kamran Ali',
      submittedBy: 'Sarah Khan',
      rollNumber: 'NUST-2022-CS-42',
      className: 'BS CS Section B',
      submissionDate: '2026-07-20',
      logo: '',
      extraDetails: [
        { id: 1, label: 'Department', value: 'School of Electrical Engineering' }
      ]
    },
    templateList: ['modern', 'classic', 'campus', 'print_friendly']
  },

  result_card: {
    title: 'Result Card Maker',
    icon: 'file-spreadsheet',
    category: 'admin',
    description: 'Calculate student percentages, grades, and marks cards.',
    defaultData: {
      instituteName: 'Beaconhouse School System',
      examTitle: 'Annual Examination Result Card',
      studentName: 'Ali Raza',
      fatherName: 'Muhammad Raza',
      rollNumber: 'BSS-8291',
      className: 'Class 8',
      sectionName: 'Green',
      logo: '',
      subjects: [
        { id: 1, name: 'Mathematics', total: '100', obtained: '94' },
        { id: 2, name: 'English Literature', total: '100', obtained: '86' },
        { id: 3, name: 'General Science', total: '100', obtained: '89' },
        { id: 4, name: 'Computer Studies', total: '100', obtained: '95' },
        { id: 5, name: 'History/Geography', total: '100', obtained: '81' }
      ],
      remarks: 'Excellent academic performance. Ali is active, diligent, and shows consistent leadership skills.',
      principalSign: 'Mr. David Paul',
      teacherSign: 'Miss Samina Malik'
    },
    templateList: ['modern', 'classic', 'campus', 'urdu_school']
  },

  certificate: {
    title: 'Certificate Builder',
    icon: 'award',
    category: 'admin',
    description: 'Create customized academic performance award certificates.',
    defaultData: {
      instituteName: 'Lahore Academy of Fine Arts',
      certificateTitle: 'Certificate of Excellence',
      recipientName: 'Ayesha Fatima',
      awardReason: 'for outstanding creative design, exceptional skill, and dedicated execution displayed in the Annual Arts Exposition.',
      dateAwarded: '2026-07-09',
      principalName: 'Professor Khalid Masood',
      coordinatorName: 'Amina Shah',
      logo: '',
      extraDetails: [
        { id: 1, label: 'Certificate No', value: 'LAFA-2026-092' }
      ]
    },
    templateList: ['modern', 'classic', 'golden_certificate', 'print_friendly']
  },

  attendance: {
    title: 'Attendance Sheet',
    icon: 'calendar',
    category: 'admin',
    description: 'A4 classroom attendance templates with custom student rows.',
    defaultData: {
      instituteName: 'Army Public School Peshawar',
      className: 'Class 9th (A)',
      monthYear: 'September 2026',
      teacherName: 'Sir Sajid Mahmood',
      currentDate: '2026-09-01',
      logo: '',
      students: [
        { id: 1, roll: '01', name: 'Zainab Ahmed', present: true, absent: false, leave: false, remarks: '' },
        { id: 2, roll: '02', name: 'Bilal Khan', present: true, absent: false, leave: false, remarks: '' },
        { id: 3, roll: '03', name: 'Hamza Farooq', present: false, absent: true, leave: false, remarks: '' },
        { id: 4, roll: '04', name: 'Fatima Malik', present: false, absent: false, leave: true, remarks: 'Sick leave' },
        { id: 5, roll: '05', name: 'Usman Ghani', present: true, absent: false, leave: false, remarks: '' }
      ]
    },
    templateList: ['modern', 'classic', 'campus', 'print_friendly']
  },

  admission: {
    title: 'Admission Form',
    icon: 'clipboard-list',
    category: 'admin',
    description: 'Professional student admission application registration forms.',
    defaultData: {
      instituteName: 'KIPS College Lahore',
      session: 'Session 2026 - 2028',
      classApplied: 'Intermediate of Computer Science (ICS)',
      address: 'Johar Town Phase 2, Lahore',
      phone: '+92 42 111-547-786',
      guardianName: 'Muhammad Farooq',
      guardianPhone: '+92 321 9876543',
      logo: '',
      studentInfo: [
        { id: 1, label: 'Gender', value: 'Male' },
        { id: 2, label: 'Date of Birth', value: '2010-04-12' },
        { id: 3, label: 'Nationality', value: 'Pakistani' }
      ],
      requiredDocs: [
        { id: 1, docName: 'Attested copy of Matriculation Certificate', checked: true },
        { id: 2, docName: 'Attested copy of Father\'s CNIC', checked: true },
        { id: 3, docName: '3 Passport size photographs', checked: true },
        { id: 4, docName: 'Character certificate from previous school', checked: false }
      ]
    },
    templateList: ['modern', 'classic', 'campus', 'print_friendly']
  },

  timetable: {
    title: 'Class Timetable',
    icon: 'clock',
    category: 'admin',
    description: 'Weekly schedule of periods, subjects, rooms, and teachers.',
    defaultData: {
      instituteName: 'City Public High School Multan',
      className: 'Grade 6',
      session: 'Term 1 (2026)',
      logo: '',
      periods: [
        { id: 1, day: 'Monday', time: '08:00 AM - 08:45 AM', subject: 'Mathematics', teacher: 'Miss Nazia', room: 'Room 12' },
        { id: 2, day: 'Monday', time: '08:45 AM - 09:30 AM', subject: 'English', teacher: 'Sir Asher', room: 'Room 12' },
        { id: 3, day: 'Tuesday', time: '08:00 AM - 08:45 AM', subject: 'General Science', teacher: 'Prof. Tariq', room: 'Physics Lab' },
        { id: 4, day: 'Wednesday', time: '09:30 AM - 10:15 AM', subject: 'Computer Studies', teacher: 'Miss Fatima', room: 'IT Lab' },
        { id: 5, day: 'Thursday', time: '11:00 AM - 11:45 AM', subject: 'Urdu', teacher: 'Mrs. Tahira', room: 'Room 12' }
      ]
    },
    templateList: ['modern', 'classic', 'campus', 'print_friendly']
  },

  date_sheet: {
    title: 'Exam Date Sheet',
    icon: 'calendar-range',
    category: 'exam',
    description: 'Generate dates, subject papers, rooms, and times.',
    defaultData: {
      instituteName: 'Punjab Group of Colleges',
      examTitle: 'Pre-Board Examination Date Sheet',
      className: 'FSc Pre-Engineering',
      session: 'Session 2025-2026',
      logo: '',
      exams: [
        { id: 1, date: '2026-07-21', day: 'Tuesday', subject: 'Physics Paper I', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
        { id: 2, date: '2026-07-23', day: 'Thursday', subject: 'Chemistry Paper I', time: '09:00 AM - 12:00 PM', room: 'Hall A' },
        { id: 3, date: '2026-07-25', day: 'Saturday', subject: 'Mathematics Paper I', time: '09:00 AM - 12:00 PM', room: 'Hall B' },
        { id: 4, date: '2026-07-28', day: 'Tuesday', subject: 'English Compulsory', time: '09:00 AM - 12:00 PM', room: 'Hall A' }
      ],
      instructions: '1. Students must carry their Admit Cards.\n2. Mobile phones are strictly prohibited in the exam halls.\n3. Arrive 30 minutes before exam time.'
    },
    templateList: ['modern', 'classic', 'campus', 'print_friendly']
  },

  notes_cover: {
    title: 'Notes Cover Maker',
    icon: 'sticky-note',
    category: 'student',
    description: 'Perfect academic binders for subjects notes and lecture covers.',
    defaultData: {
      instituteName: 'Garrison Academy Cantt',
      title: 'Advanced Electrostatics & Electromagnetism',
      subject: 'Physics Lecture Notes',
      studentName: 'Muhammad Haris',
      className: 'Grade 11 - Section D',
      teacherName: 'Dr. Sajid Malik',
      date: 'Session 225-2026',
      subtitle: 'Complete Theoretical Concepts, Solved Numerical Exercises, & Board Exams Past Papers Guidelines',
      logo: '',
      units: [
        { id: 1, name: 'Unit 11: Electrostatic Induction & Coulomb\'s Law' },
        { id: 2, name: 'Unit 12: Electric Field Intensity & Gauss\'s Theorem' },
        { id: 3, name: 'Unit 13: Capacitors & Dielectrics Properties' }
      ]
    },
    templateList: ['modern', 'classic', 'campus', 'print_friendly']
  },

  practical_file: {
    title: 'Practical File Cover',
    icon: 'folder-heart',
    category: 'student',
    description: 'Sleek project covers for laboratory journals and academy files.',
    defaultData: {
      instituteName: 'Punjab University Institute of Chemistry',
      title: 'Quantitative Organic Synthesis Laboratory Journal',
      subject: 'Advanced Chemistry Lab (CHEM-420)',
      studentName: 'Zainab Fatima',
      rollNumber: 'CHEM-2023-14',
      className: 'BS Chemistry Semester 6',
      teacherName: 'Prof. Dr. Munawwar Sabir',
      session: 'Session 2023 - 2027',
      logo: '',
      experiments: [
        { id: 1, name: 'Preparation of Acetanilide from aniline by acetylation' },
        { id: 2, name: 'Synthesis of Aspirin from salicylic acid' },
        { id: 3, name: 'Determination of Saponification value of oil sample' }
      ]
    },
    templateList: ['modern', 'classic', 'campus', 'print_friendly']
  }
};

// Application State Variables
let currentDataState = {};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  renderToolsGrid(Object.keys(TOOLS));
  initSearch();
  lucide.createIcons();
  
  // Try to load any previously active draft
  activeToolId = null;

  // Initialize ads
  if (window.EduToolsAds) {
    // Render Global Top Sticky Ad
    window.EduToolsAds.render320x50('sticky-top-ad-slot');
    
    // Render Homepage Ads
    window.EduToolsAds.render320x50('homepage-hero-ad');
    window.EduToolsAds.renderNativeBanner('homepage-grid-ad');
    window.EduToolsAds.renderNativeBanner('homepage-native-ad');
    window.EduToolsAds.render300x250('homepage-prefooter-ad');
    
    // Load Popunder and Social Bar background monetization
    window.EduToolsAds.initBackgroundAds();
  }
});

/**
 * Render the main grid of 12 tool cards
 */
function renderToolsGrid(toolIds) {
  const container = document.getElementById('tools-grid');
  if (!container) return;
  container.innerHTML = '';

  toolIds.forEach(id => {
    const tool = TOOLS[id];
    const card = document.createElement('div');
    card.className = 'bg-white border border-slate-200/60 p-6 rounded-3xl shadow-sm card-3d flex flex-col justify-between cursor-pointer';
    card.setAttribute('onclick', `enterWorkspace('${id}')`);
    card.innerHTML = `
      <div class="space-y-4">
        <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner">
          <i data-lucide="${tool.icon}" class="w-6 h-6"></i>
        </div>
        <div>
          <h3 class="text-lg font-display font-bold text-slate-900 leading-tight">${tool.title}</h3>
          <p class="text-xs text-slate-500 mt-1 leading-relaxed">${tool.description}</p>
        </div>
      </div>
      <div class="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center text-xs font-semibold text-blue-600 group">
        <span>Open Builder</span>
        <i data-lucide="arrow-right" class="w-4 h-4 transition group-hover:translate-x-1"></i>
      </div>
    `;
    container.appendChild(card);
  });
  lucide.createIcons();
}

/**
 * Filter tools by Search Query
 */
function initSearch() {
  const searchInput = document.getElementById('tool-search');
  const clearBtn = document.getElementById('clear-search-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      
      if (q) {
        clearBtn.classList.remove('hidden');
      } else {
        clearBtn.classList.add('hidden');
      }

      const filtered = Object.keys(TOOLS).filter(id => {
        const t = TOOLS[id];
        return t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      });
      renderToolsGrid(filtered);
    });
  }
}

function clearSearch() {
  const searchInput = document.getElementById('tool-search');
  if (searchInput) {
    searchInput.value = '';
    document.getElementById('clear-search-btn').classList.add('hidden');
    renderToolsGrid(Object.keys(TOOLS));
  }
}

function filterTools(category) {
  // Update filter button visuals
  document.querySelectorAll('.tool-filter-btn').forEach(btn => {
    btn.className = 'tool-filter-btn px-4 py-1.5 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-full text-xs font-semibold cursor-pointer';
  });
  
  const activeBtn = event.currentTarget;
  if (activeBtn) {
    activeBtn.className = 'tool-filter-btn px-4 py-1.5 bg-blue-600 text-white rounded-full text-xs font-semibold cursor-pointer';
  }

  if (category === 'all') {
    renderToolsGrid(Object.keys(TOOLS));
  } else {
    const filtered = Object.keys(TOOLS).filter(id => TOOLS[id].category === category);
    renderToolsGrid(filtered);
  }
}

/**
 * Enter Tool Workspace Editor
 */
function enterWorkspace(toolId) {
  activeToolId = toolId;
  
  // Restore draft or use default data
  const draftKey = `edutools_draft_${toolId}`;
  const saved = localStorage.getItem(draftKey);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      currentDataState = parsed.data || TOOLS[toolId].defaultData;
      docSizeSettings = parsed.sizeSettings || { ...docSizeSettings };
    } catch(e) {
      currentDataState = { ...TOOLS[toolId].defaultData };
    }
  } else {
    currentDataState = { ...TOOLS[toolId].defaultData };
  }

  // Set default configurations
  docSizeSettings.template = TOOLS[toolId].templateList[0];

  // Set Workspace UI headings
  const tool = TOOLS[toolId];
  document.getElementById('workspace-tool-title').textContent = tool.title;
  document.getElementById('draft-name-input').value = `My ${tool.title} Draft`;
  
  // Change tool icon
  const iconContainer = document.getElementById('workspace-tool-icon');
  iconContainer.innerHTML = `<i data-lucide="${tool.icon}" class="w-4 h-4"></i>`;

  // Render Template select options
  const tempSelect = document.getElementById('template-select');
  tempSelect.innerHTML = '';
  tool.templateList.forEach(tName => {
    const opt = document.createElement('option');
    opt.value = tName;
    opt.textContent = tName.replace('_', ' ').toUpperCase();
    tempSelect.appendChild(opt);
  });
  tempSelect.value = docSizeSettings.template;

  // Swap Views
  document.getElementById('homepage-view').classList.add('hidden');
  document.getElementById('workspace-view').classList.remove('hidden');

  // Trigger Form Inputs rendering
  switchFormTab('inputs');

  // Trigger Live Preview Rendering
  updateDocDimension();
  renderPreview();
  
  // Clear History Stack for new workspace session
  historyStack = [JSON.stringify(currentDataState)];
  historyIndex = 0;
  updateHistoryButtons();

  // Scroll to top of window
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Render Tool Ads inside workspace
  if (window.EduToolsAds) {
    window.EduToolsAds.render320x50('workspace-top-ad');
    window.EduToolsAds.render300x250('workspace-form-ad');
    window.EduToolsAds.renderNativeBanner('workspace-preview-ad');
    window.EduToolsAds.render300x250('workspace-bottom-ad');
  }
}

function exitWorkspace() {
  activeToolId = null;
  document.getElementById('workspace-view').classList.add('hidden');
  document.getElementById('homepage-view').classList.remove('hidden');
  clearSearch();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Switch Tab in Left Column (Inputs vs Design controls)
 */
function switchFormTab(tab) {
  activeTab = tab;
  const btnInputs = document.getElementById('tab-btn-inputs');
  const btnDesign = document.getElementById('tab-btn-design');
  const viewInputs = document.getElementById('active-inputs-tab');
  const viewDesign = document.getElementById('active-design-tab');

  if (tab === 'inputs') {
    btnInputs.className = 'workspace-tab-btn flex-1 text-center py-2 text-sm font-semibold text-blue-600 border-b-2 border-blue-600 cursor-pointer';
    btnDesign.className = 'workspace-tab-btn flex-1 text-center py-2 text-sm font-semibold text-slate-400 hover:text-slate-600 cursor-pointer';
    viewInputs.classList.remove('hidden');
    viewDesign.classList.add('hidden');
    renderFormInputs();
  } else {
    btnDesign.className = 'workspace-tab-btn flex-1 text-center py-2 text-sm font-semibold text-blue-600 border-b-2 border-blue-600 cursor-pointer';
    btnInputs.className = 'workspace-tab-btn flex-1 text-center py-2 text-sm font-semibold text-slate-400 hover:text-slate-600 cursor-pointer';
    viewInputs.classList.add('hidden');
    viewDesign.classList.remove('hidden');
    syncDesignControlSliders();
  }
}

/**
 * Render dynamic Form Inputs based on selected tool in LEFT COLUMN
 */
function renderFormInputs() {
  const container = document.getElementById('active-inputs-tab');
  if (!container || !activeToolId) return;
  container.innerHTML = '';

  const data = currentDataState;
  
  // Render generic text input fields based on activeToolId schema
  const fieldGroups = document.createElement('div');
  fieldGroups.className = 'space-y-4';

  if (activeToolId === 'cv') {
    fieldGroups.appendChild(createPhotoUploadField('profilePhoto', 'Profile Photo', data.profilePhoto));
    fieldGroups.appendChild(createInputField('fullName', 'Full Name', data.fullName));
    fieldGroups.appendChild(createInputField('title', 'Professional Title', data.title));
    fieldGroups.appendChild(createInputField('phone', 'Phone Number', data.phone));
    fieldGroups.appendChild(createInputField('email', 'Email Address', data.email));
    fieldGroups.appendChild(createInputField('website', 'Personal Website', data.website));
    fieldGroups.appendChild(createInputField('linkedIn', 'LinkedIn URL', data.linkedIn));
    fieldGroups.appendChild(createInputField('city', 'City', data.city));
    fieldGroups.appendChild(createInputField('address', 'Full Address', data.address));
    fieldGroups.appendChild(createTextAreaField('summary', 'Professional Summary', data.summary));

    // Dynamic Lists Accordion
    fieldGroups.appendChild(createDynamicListEditor('education', 'Education History', data.education, ['degree', 'institute', 'date', 'details']));
    fieldGroups.appendChild(createDynamicListEditor('experience', 'Professional Experience', data.experience, ['role', 'company', 'date', 'details']));
    fieldGroups.appendChild(createDynamicListEditor('skills', 'Core Skills', data.skills, ['name']));
    fieldGroups.appendChild(createDynamicListEditor('projects', 'Personal Projects', data.projects, ['name', 'tech', 'details']));
    fieldGroups.appendChild(createDynamicListEditor('languages', 'Languages', data.languages, ['name']));
    fieldGroups.appendChild(createDynamicListEditor('achievements', 'Achievements', data.achievements, ['name']));
    fieldGroups.appendChild(createDynamicListEditor('references', 'References', data.references, ['text']));
  }

  else if (activeToolId === 'question_paper') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'Institute Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('examTitle', 'Exam Title', data.examTitle));
    fieldGroups.appendChild(createInputField('className', 'Class', data.className));
    fieldGroups.appendChild(createInputField('subjectName', 'Subject', data.subjectName));
    fieldGroups.appendChild(createInputField('timeAllowed', 'Time Allowed', data.timeAllowed));
    fieldGroups.appendChild(createInputField('totalMarks', 'Total Marks', data.totalMarks));
    fieldGroups.appendChild(createInputField('examDate', 'Examination Date', data.examDate));
    fieldGroups.appendChild(createInputField('teacherName', 'Paper Setter / Teacher', data.teacherName));
    fieldGroups.appendChild(createTextAreaField('instructions', 'Exam Instructions', data.instructions));

    // Lists
    fieldGroups.appendChild(createDynamicListEditor('mcqs', 'Section A: Multiple Choice Questions (MCQs)', data.mcqs, ['question', 'marks']));
    fieldGroups.appendChild(createDynamicListEditor('shortQuestions', 'Section B: Short Questions', data.shortQuestions, ['question', 'marks']));
    fieldGroups.appendChild(createDynamicListEditor('longQuestions', 'Section C: Long Questions', data.longQuestions, ['question', 'marks']));
    fieldGroups.appendChild(createDynamicListEditor('fillBlanks', 'Section D: Fill in the Blanks', data.fillBlanks, ['question', 'marks']));
    fieldGroups.appendChild(createDynamicListEditor('trueFalse', 'Section E: True / False', data.trueFalse, ['question', 'marks']));
  }

  else if (activeToolId === 'mcq_paper') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'Institute Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('examTitle', 'Exam Title', data.examTitle));
    fieldGroups.appendChild(createInputField('className', 'Class', data.className));
    fieldGroups.appendChild(createInputField('subjectName', 'Subject', data.subjectName));
    fieldGroups.appendChild(createInputField('timeAllowed', 'Time Allowed', data.timeAllowed));
    fieldGroups.appendChild(createInputField('totalMarks', 'Total Marks', data.totalMarks));

    // Toggle button to shuffle questions
    const shuffleBtn = document.createElement('button');
    shuffleBtn.className = 'w-full py-2 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition my-2 cursor-pointer';
    shuffleBtn.textContent = 'Shuffle Questions & Key';
    shuffleBtn.onclick = shuffleMCQQuestions;
    fieldGroups.appendChild(shuffleBtn);

    // MCQs with options list
    fieldGroups.appendChild(createDynamicListEditor('mcqs', 'MCQ Question Bank', data.mcqs, ['question', 'optA', 'optB', 'optC', 'optD', 'correct', 'marks']));
  }

  else if (activeToolId === 'assignment_cover') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'Institute Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('assignmentTitle', 'Assignment Title', data.assignmentTitle));
    fieldGroups.appendChild(createInputField('subjectName', 'Subject & Code', data.subjectName));
    fieldGroups.appendChild(createInputField('submittedTo', 'Submitted To (Instructor)', data.submittedTo));
    fieldGroups.appendChild(createInputField('submittedBy', 'Submitted By (Student)', data.submittedBy));
    fieldGroups.appendChild(createInputField('rollNumber', 'Roll Number / ID', data.rollNumber));
    fieldGroups.appendChild(createInputField('className', 'Class & Section', data.className));
    fieldGroups.appendChild(createInputField('submissionDate', 'Submission Date', data.submissionDate));
    
    fieldGroups.appendChild(createDynamicListEditor('extraDetails', 'Extra Details (Custom labels)', data.extraDetails, ['label', 'value']));
  }

  else if (activeToolId === 'result_card') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'School Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('examTitle', 'Exam Title', data.examTitle));
    fieldGroups.appendChild(createInputField('studentName', 'Student Name', data.studentName));
    fieldGroups.appendChild(createInputField('fatherName', 'Father\'s Name', data.fatherName));
    fieldGroups.appendChild(createInputField('rollNumber', 'Roll Number', data.rollNumber));
    fieldGroups.appendChild(createInputField('className', 'Class', data.className));
    fieldGroups.appendChild(createInputField('sectionName', 'Section', data.sectionName));
    fieldGroups.appendChild(createTextAreaField('remarks', 'Teacher\'s Remarks', data.remarks));
    fieldGroups.appendChild(createInputField('principalSign', 'Principal Authority', data.principalSign));
    fieldGroups.appendChild(createInputField('teacherSign', 'Class Teacher Signature', data.teacherSign));

    fieldGroups.appendChild(createDynamicListEditor('subjects', 'Subjects & Grades Sheet', data.subjects, ['name', 'total', 'obtained']));
  }

  else if (activeToolId === 'certificate') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'Institution Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Academy / College Name', data.instituteName));
    fieldGroups.appendChild(createInputField('certificateTitle', 'Certificate Title', data.certificateTitle));
    fieldGroups.appendChild(createInputField('recipientName', 'Recipient (Awardee Name)', data.recipientName));
    fieldGroups.appendChild(createTextAreaField('awardReason', 'Purpose of Award', data.awardReason));
    fieldGroups.appendChild(createInputField('dateAwarded', 'Date Awarded', data.dateAwarded));
    fieldGroups.appendChild(createInputField('principalName', 'Principal Signature Label', data.principalName));
    fieldGroups.appendChild(createInputField('coordinatorName', 'Coordinator Signature Label', data.coordinatorName));

    fieldGroups.appendChild(createDynamicListEditor('extraDetails', 'Certificate ID Details', data.extraDetails, ['label', 'value']));
  }

  else if (activeToolId === 'attendance') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'Institute Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('className', 'Class & Section', data.className));
    fieldGroups.appendChild(createInputField('monthYear', 'Month & Year', data.monthYear));
    fieldGroups.appendChild(createInputField('teacherName', 'Class Teacher', data.teacherName));
    fieldGroups.appendChild(createInputField('currentDate', 'Record Date', data.currentDate));

    fieldGroups.appendChild(createDynamicListEditor('students', 'Students List', data.students, ['roll', 'name', 'remarks']));
  }

  else if (activeToolId === 'admission') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'College Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('session', 'Academic Session', data.session));
    fieldGroups.appendChild(createInputField('classApplied', 'Class/Course Applied For', data.classApplied));
    fieldGroups.appendChild(createInputField('address', 'Campus Address', data.address));
    fieldGroups.appendChild(createInputField('phone', 'Phone Number', data.phone));
    fieldGroups.appendChild(createInputField('guardianName', 'Guardian Name', data.guardianName));
    fieldGroups.appendChild(createInputField('guardianPhone', 'Guardian Phone', data.guardianPhone));

    fieldGroups.appendChild(createDynamicListEditor('studentInfo', 'Custom Student Information Rows', data.studentInfo, ['label', 'value']));
    fieldGroups.appendChild(createDynamicListEditor('requiredDocs', 'Documents Required Checklist', data.requiredDocs, ['docName']));
  }

  else if (activeToolId === 'timetable') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'Institute Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('className', 'Class', data.className));
    fieldGroups.appendChild(createInputField('session', 'Session / Term', data.session));

    fieldGroups.appendChild(createDynamicListEditor('periods', 'Periods & Lectures Timetable', data.periods, ['day', 'time', 'subject', 'teacher', 'room']));
  }

  else if (activeToolId === 'date_sheet') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'Institute Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('examTitle', 'Exam Title', data.examTitle));
    fieldGroups.appendChild(createInputField('className', 'Class', data.className));
    fieldGroups.appendChild(createInputField('session', 'Session / Year', data.session));
    fieldGroups.appendChild(createTextAreaField('instructions', 'Exam Instructions', data.instructions));

    fieldGroups.appendChild(createDynamicListEditor('exams', 'Exams Schedule Date Sheet', data.exams, ['date', 'day', 'subject', 'time', 'room']));
  }

  else if (activeToolId === 'notes_cover') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'Academy Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('title', 'Notes Main Title', data.title));
    fieldGroups.appendChild(createInputField('subject', 'Subject Name', data.subject));
    fieldGroups.appendChild(createInputField('studentName', 'Student Name', data.studentName));
    fieldGroups.appendChild(createInputField('className', 'Class / Section', data.className));
    fieldGroups.appendChild(createInputField('teacherName', 'Prepared By (Teacher)', data.teacherName));
    fieldGroups.appendChild(createInputField('date', 'Date / Session', data.date));
    fieldGroups.appendChild(createTextAreaField('subtitle', 'Notes Subtitle', data.subtitle));

    fieldGroups.appendChild(createDynamicListEditor('units', 'Chapters / Syllabus Outlines', data.units, ['name']));
  }

  else if (activeToolId === 'practical_file') {
    fieldGroups.appendChild(createPhotoUploadField('logo', 'College Logo', data.logo));
    fieldGroups.appendChild(createInputField('instituteName', 'Institute Name', data.instituteName));
    fieldGroups.appendChild(createInputField('title', 'Journal / Practical File Title', data.title));
    fieldGroups.appendChild(createInputField('subject', 'Subject Name', data.subject));
    fieldGroups.appendChild(createInputField('studentName', 'Student Name', data.studentName));
    fieldGroups.appendChild(createInputField('rollNumber', 'Roll Number', data.rollNumber));
    fieldGroups.appendChild(createInputField('className', 'Class / Department', data.className));
    fieldGroups.appendChild(createInputField('teacherName', 'Submitted To (Teacher)', data.teacherName));
    fieldGroups.appendChild(createInputField('session', 'Academic Session', data.session));

    fieldGroups.appendChild(createDynamicListEditor('experiments', 'Experiments List', data.experiments, ['name']));
  }

  container.appendChild(fieldGroups);
}

/**
 * Creates a beautiful text input block
 */
function createInputField(fieldKey, labelText, value) {
  const div = document.createElement('div');
  div.className = 'space-y-1';
  div.innerHTML = `
    <label class="block text-xs font-semibold text-slate-500 uppercase">${labelText}</label>
    <input type="text" value="${value || ''}" oninput="updateFieldState('${fieldKey}', this.value)" class="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600">
  `;
  return div;
}

/**
 * Creates a beautiful textarea block
 */
function createTextAreaField(fieldKey, labelText, value) {
  const div = document.createElement('div');
  div.className = 'space-y-1';
  div.innerHTML = `
    <label class="block text-xs font-semibold text-slate-500 uppercase">${labelText}</label>
    <textarea rows="3" oninput="updateFieldState('${fieldKey}', this.value)" class="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600">${value || ''}</textarea>
  `;
  return div;
}

/**
 * Creates a Photo/Logo upload module with crop preview
 */
function createPhotoUploadField(fieldKey, labelText, base64Value) {
  const div = document.createElement('div');
  div.className = 'space-y-2 p-4 bg-slate-50/50 border border-slate-200/50 rounded-2xl flex flex-col md:flex-row items-center gap-4';
  
  const imgPlaceholder = base64Value 
    ? `<img src="${base64Value}" class="w-16 h-16 object-cover rounded-xl border border-slate-200 shadow-sm" id="upload-preview-${fieldKey}">`
    : `<div class="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 border border-slate-200 border-dashed" id="upload-preview-${fieldKey}"><i data-lucide="image" class="w-6 h-6"></i></div>`;

  div.innerHTML = `
    ${imgPlaceholder}
    <div class="flex-1 space-y-1 text-center md:text-left w-full">
      <label class="block text-xs font-bold text-slate-600 uppercase">${labelText}</label>
      <div class="flex flex-wrap gap-2 justify-center md:justify-start">
        <label class="px-3 py-1.5 bg-blue-600 text-white font-semibold rounded-lg text-xs hover:bg-blue-700 cursor-pointer transition">
          Upload Image
          <input type="file" accept="image/*" class="hidden" onchange="handleImageFile(this, '${fieldKey}')">
        </label>
        ${base64Value ? `<button onclick="removeUploadedImage('${fieldKey}')" class="px-3 py-1.5 bg-white border border-rose-200 text-rose-600 font-semibold rounded-lg text-xs hover:bg-rose-50 transition cursor-pointer">Remove</button>` : ''}
      </div>
    </div>
  `;
  return div;
}

function handleImageFile(input, fieldKey) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const base64 = e.target.result;
    updateFieldState(fieldKey, base64);
    renderFormInputs();
  };
  reader.readAsDataURL(file);
}

function removeUploadedImage(fieldKey) {
  updateFieldState(fieldKey, '');
  renderFormInputs();
}

/**
 * Creates a robust inline dynamic list manager (Education, skills, questions, etc.)
 */
function createDynamicListEditor(listKey, sectionTitle, listData, itemKeys) {
  const wrapper = document.createElement('div');
  wrapper.className = 'border border-slate-200/80 rounded-2xl overflow-hidden bg-white';
  
  // Header
  const header = document.createElement('div');
  header.className = 'bg-slate-50 px-4 py-3 border-b border-slate-100 flex justify-between items-center';
  header.innerHTML = `
    <h4 class="text-xs font-bold text-slate-700 uppercase tracking-wide">${sectionTitle}</h4>
    <button onclick="addListItemInline('${listKey}', '${itemKeys.join(',')}')" class="px-2.5 py-1 bg-blue-600 text-white font-semibold rounded-lg text-[10px] hover:bg-blue-700 flex items-center gap-1 cursor-pointer">
      <i data-lucide="plus" class="w-3 h-3"></i> Add New
    </button>
  `;
  wrapper.appendChild(header);

  // List Rows
  const listContainer = document.createElement('div');
  listContainer.className = 'divide-y divide-slate-100';

  if (!listData || listData.length === 0) {
    listContainer.innerHTML = '<div class="p-4 text-xs text-slate-400 text-center italic">No items yet. Click Add New above.</div>';
  } else {
    listData.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'p-3 flex items-center justify-between gap-3 bg-white hover:bg-slate-50/50 transition';
      
      const primaryValue = item[itemKeys[0]] || item[itemKeys[1]] || 'List Item';
      const secondaryValue = item[itemKeys[1]] || item[itemKeys[2]] || '';

      row.innerHTML = `
        <div class="flex-1 min-w-0 pr-2">
          <p class="text-xs font-semibold text-slate-800 truncate">${primaryValue}</p>
          ${secondaryValue ? `<p class="text-[10px] text-slate-400 truncate">${secondaryValue}</p>` : ''}
        </div>
        <div class="flex items-center gap-1 shrink-0">
          <button onclick="moveListItem('${listKey}', ${index}, 'up')" class="p-1 hover:bg-slate-100 text-slate-500 rounded-md cursor-pointer" title="Move Up"><i data-lucide="arrow-up" class="w-3.5 h-3.5"></i></button>
          <button onclick="moveListItem('${listKey}', ${index}, 'down')" class="p-1 hover:bg-slate-100 text-slate-500 rounded-md cursor-pointer" title="Move Down"><i data-lucide="arrow-down" class="w-3.5 h-3.5"></i></button>
          <button onclick="editListItemInline('${listKey}', ${index}, '${itemKeys.join(',')}')" class="p-1 hover:bg-slate-100 text-blue-600 rounded-md cursor-pointer" title="Edit"><i data-lucide="edit" class="w-3.5 h-3.5"></i></button>
          <button onclick="deleteListItem('${listKey}', ${index})" class="p-1 hover:bg-slate-100 text-rose-600 rounded-md cursor-pointer" title="Delete"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
        </div>
      `;
      listContainer.appendChild(row);
    });
  }
  wrapper.appendChild(listContainer);
  return wrapper;
}

/**
 * Handle dynamic field changes & Autosave History
 */
function updateFieldState(key, val) {
  currentDataState[key] = val;
  pushHistory();
  renderPreview();
  triggerAutoSaveDraft();
}

function pushHistory() {
  const snapshot = JSON.stringify(currentDataState);
  
  // Cut any redo history if we made a new action
  if (historyIndex < historyStack.length - 1) {
    historyStack = historyStack.slice(0, historyIndex + 1);
  }

  historyStack.push(snapshot);
  if (historyStack.length > MAX_HISTORY) {
    historyStack.shift();
  }
  historyIndex = historyStack.length - 1;
  updateHistoryButtons();
}

function triggerUndo() {
  if (historyIndex > 0) {
    historyIndex--;
    currentDataState = JSON.parse(historyStack[historyIndex]);
    renderFormInputs();
    renderPreview();
    updateHistoryButtons();
    triggerAutoSaveDraft();
  }
}

function triggerRedo() {
  if (historyIndex < historyStack.length - 1) {
    historyIndex++;
    currentDataState = JSON.parse(historyStack[historyIndex]);
    renderFormInputs();
    renderPreview();
    updateHistoryButtons();
    triggerAutoSaveDraft();
  }
}

function updateHistoryButtons() {
  document.getElementById('btn-undo').disabled = (historyIndex <= 0);
  document.getElementById('btn-redo').disabled = (historyIndex >= historyStack.length - 1);
}

/**
 * Inline addition and editing of lists
 */
function addListItemInline(listKey, itemKeysStr) {
  const keys = itemKeysStr.split(',');
  const newItem = { id: Date.now() };
  keys.forEach(k => newItem[k] = '');
  
  if (!currentDataState[listKey]) {
    currentDataState[listKey] = [];
  }
  currentDataState[listKey].push(newItem);
  
  pushHistory();
  renderFormInputs();
  renderPreview();
  triggerAutoSaveDraft();

  // Highlight and trigger editing immediately
  editListItemInline(listKey, currentDataState[listKey].length - 1, itemKeysStr);
}

window.toggleCorrectChoiceDropdown = function(val) {
  const container = document.getElementById('correct-choice-container');
  const correctSelect = document.getElementById('modal-field-correct');
  if (container && correctSelect) {
    if (val === 'yes') {
      container.classList.remove('hidden');
      if (correctSelect.value === 'no') {
        correctSelect.value = 'A';
      }
    } else {
      container.classList.add('hidden');
      correctSelect.value = 'no';
    }
  }
};

function editListItemInline(listKey, index, itemKeysStr) {
  const keys = itemKeysStr.split(',');
  const item = currentDataState[listKey][index];
  
  // Open modal/popup prompt or generate inline forms
  // To keep it perfectly mobile-first and bulletproof, render inline input fields in place
  const container = document.getElementById('active-inputs-tab');
  const overlay = document.createElement('div');
  overlay.className = 'fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4';
  overlay.id = 'inline-edit-modal';
  
  let formHTML = `<div class="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl border border-slate-100 space-y-4">
    <div class="flex justify-between items-center border-b border-slate-100 pb-3">
      <h4 class="font-display font-bold text-slate-800 text-base">Edit List Entry</h4>
      <button onclick="closeInlineModal()" class="text-slate-400 hover:text-slate-600"><i data-lucide="x" class="w-5 h-5"></i></button>
    </div>
    <div class="space-y-3 max-h-[60vh] overflow-y-auto pr-1">`;

  keys.forEach(k => {
    // Generate input or select options depending on field
    if (k === 'correct') {
      const hasCorrect = (item[k] && item[k] !== 'no') ? 'yes' : 'no';
      formHTML += `
        <div class="space-y-1">
          <label class="block text-[10px] font-bold text-slate-500 uppercase">Give Correct Answer Choice?</label>
          <select id="modal-field-correct-toggle" onchange="toggleCorrectChoiceDropdown(this.value)" class="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600">
            <option value="yes" ${hasCorrect === 'yes' ? 'selected' : ''}>Yes</option>
            <option value="no" ${hasCorrect === 'no' ? 'selected' : ''}>No</option>
          </select>
        </div>
        <div id="correct-choice-container" class="space-y-1 ${hasCorrect === 'no' ? 'hidden' : ''}">
          <label class="block text-[10px] font-bold text-slate-500 uppercase">Correct Option (A, B, C, D)</label>
          <select id="modal-field-${k}" class="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600">
            <option value="no" ${item[k] === 'no' ? 'selected' : ''} class="hidden">no</option>
            <option value="A" ${item[k] === 'A' || !item[k] ? 'selected' : ''}>A</option>
            <option value="B" ${item[k] === 'B' ? 'selected' : ''}>B</option>
            <option value="C" ${item[k] === 'C' ? 'selected' : ''}>C</option>
            <option value="D" ${item[k] === 'D' ? 'selected' : ''}>D</option>
          </select>
        </div>
      `;
    } else {
      formHTML += `
        <div class="space-y-1">
          <label class="block text-[10px] font-bold text-slate-500 uppercase">${k.replace(/([A-Z])/g, ' $1').trim()}</label>
          <input type="text" id="modal-field-${k}" value="${item[k] || ''}" class="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600">
        </div>
      `;
    }
  });

  formHTML += `</div>
    <div class="flex gap-2 pt-3 border-t border-slate-100">
      <button onclick="saveInlineItem('${listKey}', ${index}, '${itemKeysStr}')" class="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs cursor-pointer">Save Changes</button>
      <button onclick="closeInlineModal()" class="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-xl text-xs cursor-pointer">Cancel</button>
    </div>
  </div>`;

  overlay.innerHTML = formHTML;
  document.body.appendChild(overlay);
  lucide.createIcons();
}

function closeInlineModal() {
  const modal = document.getElementById('inline-edit-modal');
  if (modal) modal.remove();
}

function saveInlineItem(listKey, index, itemKeysStr) {
  const keys = itemKeysStr.split(',');
  const item = currentDataState[listKey][index];
  
  keys.forEach(k => {
    const input = document.getElementById(`modal-field-${k}`);
    if (input) {
      item[k] = input.value;
    }
  });

  closeInlineModal();
  pushHistory();
  renderFormInputs();
  renderPreview();
  triggerAutoSaveDraft();
}

function deleteListItem(listKey, index) {
  currentDataState[listKey].splice(index, 1);
  pushHistory();
  renderFormInputs();
  renderPreview();
  triggerAutoSaveDraft();
}

function moveListItem(listKey, index, direction) {
  const list = currentDataState[listKey];
  if (direction === 'up' && index > 0) {
    const temp = list[index];
    list[index] = list[index - 1];
    list[index - 1] = temp;
  } else if (direction === 'down' && index < list.length - 1) {
    const temp = list[index];
    list[index] = list[index + 1];
    list[index + 1] = temp;
  }
  pushHistory();
  renderFormInputs();
  renderPreview();
  triggerAutoSaveDraft();
}

/**
 * Shuffle MCQ Questions
 */
function shuffleMCQQuestions() {
  if (currentDataState.mcqs && currentDataState.mcqs.length > 1) {
    // Standard Fisher-Yates shuffle
    for (let i = currentDataState.mcqs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = currentDataState.mcqs[i];
      currentDataState.mcqs[i] = currentDataState.mcqs[j];
      currentDataState.mcqs[j] = temp;
    }
    pushHistory();
    renderFormInputs();
    renderPreview();
    triggerAutoSaveDraft();
    showToast('MCQs Question list shuffled!');
  }
}

/**
 * Clear or reset document to factory defaults
 */
function confirmResetTool() {
  if (confirm('Are you sure you want to reset this tool to its default entries? All your edits will be cleared.')) {
    currentDataState = { ...TOOLS[activeToolId].defaultData };
    pushHistory();
    renderFormInputs();
    renderPreview();
    triggerAutoSaveDraft();
    showToast('Tool configuration reset to defaults!');
  }
}

/**
 * Handle Theme Preset Swapping
 */
function changeThemePreset(presetId) {
  docSizeSettings.theme = presetId;
  renderPreview();
}

/**
 * Handle Layout Template Preset Swapping
 */
function changeTemplatePreset(templateId) {
  docSizeSettings.template = templateId;
  renderPreview();
}

/**
 * Update Document Dimensions instantly
 */
function updateDocDimension() {
  const docSelect = document.getElementById('doc-size-select');
  const orientationSelect = document.getElementById('doc-orientation-select');
  const sheet = document.getElementById('a4-document-sheet');

  if (docSelect && sheet) {
    docSizeSettings.size = docSelect.value;
    docSizeSettings.orientation = orientationSelect.value;

    // Reset layout classes
    sheet.className = 'a4-preview-sheet shadow-xl bg-white border border-slate-300 transition-all relative';
    sheet.classList.add(`size-${docSizeSettings.size}`);
    
    if (docSizeSettings.orientation === 'landscape') {
      sheet.classList.add('landscape');
    }
  }
}

/**
 * Synchronize Sizing controls state from sliders
 */
function syncDesignControlSliders() {
  document.getElementById('slider-font-size').value = docSizeSettings.fontSize;
  document.getElementById('label-font-size').textContent = `${docSizeSettings.fontSize}px`;

  document.getElementById('slider-margin').value = docSizeSettings.margin;
  document.getElementById('label-margin').textContent = `${docSizeSettings.margin}px`;

  document.getElementById('slider-logo-size').value = docSizeSettings.logoSize;
  document.getElementById('label-logo-size').textContent = `${docSizeSettings.logoSize}px`;

  document.getElementById('slider-table-padding').value = docSizeSettings.padding;
  document.getElementById('label-table-padding').textContent = `${docSizeSettings.padding}px`;

  document.getElementById('slider-line-height').value = Math.round(docSizeSettings.lineHeight * 10);
  document.getElementById('label-line-height').textContent = `${docSizeSettings.lineHeight}`;

  document.getElementById('slider-watermark-opacity').value = Math.round(docSizeSettings.watermark * 10);
  document.getElementById('label-watermark-opacity').textContent = `${docSizeSettings.watermark}`;
}

/**
 * Live slider adjustments
 */
function updatePreviewSizeSettings() {
  docSizeSettings.fontSize = parseInt(document.getElementById('slider-font-size').value);
  document.getElementById('label-font-size').textContent = `${docSizeSettings.fontSize}px`;

  docSizeSettings.margin = parseInt(document.getElementById('slider-margin').value);
  document.getElementById('label-margin').textContent = `${docSizeSettings.margin}px`;

  docSizeSettings.logoSize = parseInt(document.getElementById('slider-logo-size').value);
  document.getElementById('label-logo-size').textContent = `${docSizeSettings.logoSize}px`;

  docSizeSettings.padding = parseInt(document.getElementById('slider-table-padding').value);
  document.getElementById('label-table-padding').textContent = `${docSizeSettings.padding}px`;

  docSizeSettings.lineHeight = parseInt(document.getElementById('slider-line-height').value) / 10;
  document.getElementById('label-line-height').textContent = `${docSizeSettings.lineHeight}`;

  docSizeSettings.watermark = parseInt(document.getElementById('slider-watermark-opacity').value) / 10;
  document.getElementById('label-watermark-opacity').textContent = `${docSizeSettings.watermark}`;

  renderPreview();
}

function applyRecommendedSize() {
  docSizeSettings = { ...docSizeSettings, ...SIZE_PRESETS.recommended };
  syncDesignControlSliders();
  renderPreview();
  showToast('Recommended dimensions applied!');
}

function applyDefaultSize() {
  docSizeSettings = { ...docSizeSettings, ...SIZE_PRESETS.default };
  syncDesignControlSliders();
  renderPreview();
  showToast('Default settings applied!');
}

/**
 * LocalStorage draft saves
 */
function triggerAutoSaveDraft() {
  if (activeToolId) {
    const draftKey = `edutools_draft_${activeToolId}`;
    const payload = {
      data: currentDataState,
      sizeSettings: docSizeSettings
    };
    localStorage.setItem(draftKey, JSON.stringify(payload));
  }
}

/**
 * ZOOM AND FIT ENGINE
 */
function zoomIn() {
  if (currentZoom < 200) {
    currentZoom += 15;
    applyPreviewZoom();
  }
}

function zoomOut() {
  if (currentZoom > 40) {
    currentZoom -= 15;
    applyPreviewZoom();
  }
}

function resetZoom() {
  currentZoom = 100;
  applyPreviewZoom();
}

function zoomToFit() {
  // Compute best fit width inside container
  const container = document.querySelector('.a4-preview-container');
  const sheet = document.getElementById('a4-document-sheet');
  if (container && sheet) {
    const padding = 48;
    const cw = container.clientWidth - padding;
    const sw = sheet.offsetWidth;
    currentZoom = Math.round((cw / sw) * 100);
    applyPreviewZoom();
  }
}

function applyPreviewZoom() {
  const sheet = document.getElementById('a4-document-sheet');
  if (sheet) {
    sheet.style.transform = `scale(${currentZoom / 100})`;
    document.getElementById('preview-zoom-label').textContent = `${currentZoom}%`;
  }
}

/**
 * Toast Notifications
 */
function showToast(msg) {
  const toast = document.getElementById('toast-notif');
  const label = document.getElementById('toast-message');
  if (toast && label) {
    label.textContent = msg;
    toast.className = "fixed bottom-20 right-6 z-50 transform translate-y-0 opacity-100 transition-all duration-300 pointer-events-auto bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg border border-slate-800 flex items-center gap-2";
    setTimeout(() => {
      toast.className = "fixed bottom-20 right-6 z-50 transform translate-y-20 opacity-0 transition-all duration-300 pointer-events-none bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg border border-slate-800 flex items-center gap-2";
    }, 2500);
  }
}

function toggleFAQ(btn) {
  const panel = btn.nextElementSibling;
  const icon = btn.querySelector('[data-lucide="chevron-down"]');
  if (panel.classList.contains('hidden')) {
    panel.classList.remove('hidden');
    if (icon) icon.style.transform = 'rotate(180deg)';
  } else {
    panel.classList.add('hidden');
    if (icon) icon.style.transform = 'rotate(0deg)';
  }
}

function handleSmartlinkCTA() {
  if (window.EduToolsAds) {
    window.EduToolsAds.handleSmartlink();
  } else {
    window.open('https://www.effectivecpmnetwork.com/qvsmbr3cr?key=1ec0d30a097fd4cca5734e9dec15c96b', '_blank');
  }
}

function openToolWithSmartlink(toolId) {
  if (window.EduToolsAds) {
    window.EduToolsAds.handleSmartlink();
  }
  enterWorkspace(toolId);
}

/**
 * Live A4 Preview layout compilation and render engine
 */
function renderPreview() {
  const sheet = document.getElementById('a4-document-sheet');
  if (!sheet || !activeToolId) return;

  const data = currentDataState;
  const template = docSizeSettings.template;
  const theme = THEME_PRESETS[docSizeSettings.theme];
  const size = docSizeSettings;

  // Urdu support logic
  const isUrdu = template.includes('urdu') || template.includes('madrasa');
  sheet.style.direction = isUrdu ? 'rtl' : 'ltr';
  sheet.style.textAlign = isUrdu ? 'right' : 'left';
  sheet.style.fontSize = `${size.fontSize}px`;
  sheet.style.padding = `${size.margin}px`;
  sheet.style.lineHeight = `${size.lineHeight}`;

  // Establish custom colors dynamically
  sheet.style.setProperty('--primary', theme.primary);
  sheet.style.setProperty('--secondary', theme.secondary);
  sheet.style.setProperty('--bg-light', theme.bg);
  sheet.style.setProperty('--border-light', theme.border);

  // Generate Inner Preview Document structure
  let bodyHTML = '';

  // Background / watermark style
  const watermarkOpacity = size.watermark;
  const watermarkText = data.instituteName || data.fullName || 'EduToolsHub';
  const watermarkHTML = `
    <div style="position: absolute; inset: 0; display: flex; items-center; justify-content: center; pointer-events: none; z-index: 0; opacity: ${watermarkOpacity}; transform: rotate(-35deg);">
      <h1 class="text-6xl font-bold uppercase tracking-widest text-slate-400 select-none">${watermarkText}</h1>
    </div>
  `;

  // Start building tool layouts
  if (activeToolId === 'cv') {
    bodyHTML = compileCVLayout(data, template, theme, size);
  } else if (activeToolId === 'question_paper') {
    bodyHTML = compileQuestionPaperLayout(data, template, theme, size);
  } else if (activeToolId === 'mcq_paper') {
    bodyHTML = compileMCQsPaperLayout(data, template, theme, size);
  } else if (activeToolId === 'assignment_cover') {
    bodyHTML = compileAssignmentCoverLayout(data, template, theme, size);
  } else if (activeToolId === 'result_card') {
    bodyHTML = compileResultCardLayout(data, template, theme, size);
  } else if (activeToolId === 'certificate') {
    bodyHTML = compileCertificateLayout(data, template, theme, size);
  } else if (activeToolId === 'attendance') {
    bodyHTML = compileAttendanceLayout(data, template, theme, size);
  } else if (activeToolId === 'admission') {
    bodyHTML = compileAdmissionLayout(data, template, theme, size);
  } else if (activeToolId === 'timetable') {
    bodyHTML = compileTimetableLayout(data, template, theme, size);
  } else if (activeToolId === 'date_sheet') {
    bodyHTML = compileDateSheetLayout(data, template, theme, size);
  } else if (activeToolId === 'notes_cover') {
    bodyHTML = compileNotesCoverLayout(data, template, theme, size);
  } else if (activeToolId === 'practical_file') {
    bodyHTML = compilePracticalFileLayout(data, template, theme, size);
  }

  // Update DOM
  sheet.innerHTML = `
    ${watermarkHTML}
    <div class="relative z-10 w-full h-full flex flex-col justify-between">
      ${bodyHTML}
    </div>
  `;
}

/**
 * ----------------- COMPILE LAYOUTS SECTION -----------------
 */

function compileCVLayout(data, temp, theme, size) {
  const photoHTML = data.profilePhoto 
    ? `<img src="${data.profilePhoto}" style="width: ${size.logoSize}px; height: ${size.logoSize}px; object-fit: cover; border-radius: 50%; border: 3px solid ${theme.primary}; shadow-md;">`
    : '';

  const headerHTML = `
    <div class="flex items-center justify-between border-b-2 pb-4 mb-6" style="border-color: ${theme.primary};">
      <div class="space-y-1">
        <h1 class="text-3xl font-display font-bold" style="color: ${theme.primary};">${data.fullName}</h1>
        <p class="text-md font-semibold text-slate-600">${data.title}</p>
        <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
          <span><i class="inline w-3 h-3"></i> ${data.phone}</span>
          <span>${data.email}</span>
          <span>${data.city}</span>
          ${data.website ? `<span>${data.website}</span>` : ''}
        </div>
      </div>
      ${photoHTML}
    </div>
  `;

  // Helper section renderer
  const renderSec = (title, list, itemRender) => {
    if (!list || list.length === 0) return '';
    return `
      <div class="mb-5 space-y-2">
        <h3 class="text-xs font-bold uppercase tracking-wider pb-1 border-b" style="color: ${theme.primary}; border-color: ${theme.border};">${title}</h3>
        <div class="space-y-2">${list.map(itemRender).join('')}</div>
      </div>
    `;
  };

  const body = `
    <div class="space-y-4">
      <p class="text-xs text-slate-600 italic leading-relaxed mb-4">${data.summary}</p>
      
      ${renderSec('Education', data.education, x => `
        <div class="flex justify-between text-xs">
          <div>
            <strong class="text-slate-800">${x.degree}</strong> - <span class="text-slate-600 font-medium">${x.institute}</span>
            <p class="text-[11px] text-slate-500 mt-0.5">${x.details || ''}</p>
          </div>
          <span class="text-slate-500 font-semibold shrink-0">${x.date}</span>
        </div>
      `)}

      ${renderSec('Experience', data.experience, x => `
        <div class="flex justify-between text-xs">
          <div>
            <strong class="text-slate-800">${x.role}</strong> - <span class="text-slate-600 font-medium">${x.company}</span>
            <p class="text-[11px] text-slate-500 mt-0.5">${x.details || ''}</p>
          </div>
          <span class="text-slate-500 font-semibold shrink-0">${x.date}</span>
        </div>
      `)}

      <div class="grid grid-cols-2 gap-6">
        ${renderSec('Core Skills', data.skills, x => `<span class="inline-block bg-slate-50 border border-slate-200 text-slate-700 text-[11px] px-2.5 py-0.5 rounded-md font-medium mr-1 mb-1">${x.name}</span>`)}
        ${renderSec('Languages', data.languages, x => `<span class="inline-block bg-slate-50 text-slate-700 text-[11px] px-2.5 py-0.5 border border-slate-200 rounded-md font-medium mr-1 mb-1">${x.name}</span>`)}
      </div>

      ${renderSec('Projects', data.projects, x => `
        <div class="text-xs">
          <strong class="text-slate-800">${x.name}</strong> <span class="text-[10px] text-slate-400">(${x.tech})</span>
          <p class="text-[11px] text-slate-500 mt-0.5">${x.details}</p>
        </div>
      `)}

      ${renderSec('Achievements', data.achievements, x => `<p class="text-xs text-slate-700 font-medium">• ${x.name}</p>`)}
      ${renderSec('References', data.references, x => `<p class="text-xs text-slate-500 italic">${x.text}</p>`)}
    </div>
  `;

  return headerHTML + body;
}

function compileQuestionPaperLayout(data, temp, theme, size) {
  const logoHTML = data.logo 
    ? `<img src="${data.logo}" style="width: ${size.logoSize}px; height: auto;" class="rounded-lg">`
    : '';

  const isUrdu = temp.includes('urdu');
  
  const headerHTML = `
    <div class="flex items-center justify-between border-b-2 pb-4 mb-6" style="border-color: ${theme.primary};">
      <div class="text-center flex-1 space-y-1">
        <h1 class="text-2xl font-display font-bold uppercase tracking-tight" style="color: ${theme.primary};">${data.instituteName}</h1>
        <h2 class="text-sm font-semibold text-slate-700">${data.examTitle}</h2>
        <div class="grid grid-cols-3 gap-2 text-xs font-semibold text-slate-500 max-w-xl mx-auto pt-2">
          <span><strong>Class:</strong> ${data.className}</span>
          <span><strong>Subject:</strong> ${data.subjectName}</span>
          <span><strong>Marks:</strong> ${data.totalMarks}</span>
          <span><strong>Time:</strong> ${data.timeAllowed}</span>
          <span><strong>Date:</strong> ${data.examDate}</span>
          <span><strong>Setter:</strong> ${data.teacherName}</span>
        </div>
      </div>
      ${logoHTML}
    </div>
    <div class="bg-slate-50 border p-3 rounded-xl mb-6 text-xs text-slate-600 leading-relaxed">
      <strong>Instructions:</strong>
      <p class="whitespace-pre-line mt-1">${data.instructions}</p>
    </div>
  `;

  let sectionHTML = '';
  let counter = 1;

  if (data.mcqs && data.mcqs.length > 0) {
    sectionHTML += `
      <div class="mb-6">
        <h3 class="text-sm font-bold uppercase border-b pb-1 mb-3" style="color: ${theme.primary}; border-color: ${theme.border};">Section A: Multiple Choice Questions (Marks: ${data.mcqs.length * 2})</h3>
        <ol class="list-decimal pl-5 space-y-2 text-xs">
          ${data.mcqs.map(q => `<li class="font-medium text-slate-800">${q.question} <span class="text-slate-400 font-mono text-[10px]">(${q.marks || 2} Marks)</span></li>`).join('')}
        </ol>
      </div>
    `;
  }

  if (data.shortQuestions && data.shortQuestions.length > 0) {
    sectionHTML += `
      <div class="mb-6">
        <h3 class="text-sm font-bold uppercase border-b pb-1 mb-3" style="color: ${theme.primary}; border-color: ${theme.border};">Section B: Short Questions</h3>
        <ol class="list-decimal pl-5 space-y-2 text-xs">
          ${data.shortQuestions.map(q => `<li class="font-medium text-slate-800">${q.question} <span class="text-slate-400 font-mono text-[10px]">(${q.marks || 5} Marks)</span></li>`).join('')}
        </ol>
      </div>
    `;
  }

  if (data.longQuestions && data.longQuestions.length > 0) {
    sectionHTML += `
      <div class="mb-6">
        <h3 class="text-sm font-bold uppercase border-b pb-1 mb-3" style="color: ${theme.primary}; border-color: ${theme.border};">Section C: Long Questions</h3>
        <ol class="list-decimal pl-5 space-y-2 text-xs">
          ${data.longQuestions.map(q => `<li class="font-medium text-slate-800">${q.question} <span class="text-slate-400 font-mono text-[10px]">(${q.marks || 10} Marks)</span></li>`).join('')}
        </ol>
      </div>
    `;
  }

  return headerHTML + sectionHTML;
}

function compileMCQsPaperLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: ${size.logoSize}px; height: auto;">` : '';

  const headerHTML = `
    <div class="flex items-center justify-between border-b pb-4 mb-6">
      <div class="text-center flex-1">
        <h1 class="text-xl font-display font-bold" style="color: ${theme.primary};">${data.instituteName}</h1>
        <h2 class="text-xs font-semibold text-slate-500 uppercase mt-1">${data.examTitle} - MCQs Test</h2>
        <div class="grid grid-cols-4 gap-2 text-xs text-slate-500 font-semibold pt-2 max-w-md mx-auto">
          <span>Class: ${data.className}</span>
          <span>Subject: ${data.subjectName}</span>
          <span>Time: ${data.timeAllowed}</span>
          <span>Marks: ${data.totalMarks}</span>
        </div>
      </div>
      ${logoHTML}
    </div>
  `;

  const mcqsHTML = `
    <div class="space-y-4">
      ${data.mcqs.map((q, idx) => `
        <div class="text-xs space-y-1">
          <p class="font-bold text-slate-800">${idx + 1}. ${q.question} <span class="text-slate-400">(${q.marks || 1} M)</span></p>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-2 pl-4 text-slate-600">
            <span><strong>A)</strong> ${q.optA}</span>
            <span><strong>B)</strong> ${q.optB}</span>
            <span><strong>C)</strong> ${q.optC}</span>
            <span><strong>D)</strong> ${q.optD}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  const keyHTML = data.showAnswerKey ? `
    <div class="mt-8 pt-4 border-t border-dashed border-slate-200">
      <h4 class="text-xs font-bold text-slate-700 uppercase mb-2">OMR Correct Answer Keys</h4>
      <div class="flex flex-wrap gap-4 text-xs font-mono">
        ${data.mcqs.map((q, idx) => `<span><strong>Q${idx + 1}:</strong> ${(q.correct && q.correct !== 'no') ? q.correct : '-'}</span>`).join('')}
      </div>
    </div>
  ` : '';

  return headerHTML + mcqsHTML + keyHTML;
}

function compileAssignmentCoverLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: 120px; height: auto;" class="mx-auto mb-6">` : '';

  return `
    <div class="flex-grow flex flex-col justify-between items-center text-center p-8 border-4 border-double" style="border-color: ${theme.primary};">
      
      <!-- Upper Section -->
      <div class="space-y-4 w-full">
        ${logoHTML}
        <h1 class="text-2xl font-display font-extrabold" style="color: ${theme.primary};">${data.instituteName}</h1>
        <p class="text-xs font-semibold text-slate-400 uppercase tracking-widest">Academic Assignment Cover</p>
      </div>

      <!-- Main Title -->
      <div class="my-12 py-6 border-y-2 border-dashed w-full space-y-3" style="border-color: ${theme.border};">
        <h2 class="text-3xl font-display font-bold leading-tight" style="color: ${theme.primary};">${data.assignmentTitle}</h2>
        <p class="text-sm font-semibold text-slate-500">${data.subjectName}</p>
      </div>

      <!-- Submitted details Grid -->
      <div class="grid grid-cols-2 gap-8 text-left w-full max-w-xl mx-auto pt-6 text-xs bg-slate-50 p-6 rounded-2xl border">
        <div class="space-y-2 border-r pr-4">
          <p class="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Submitted To</p>
          <strong class="text-slate-800 text-sm block">${data.submittedTo}</strong>
          <p class="text-[11px] text-slate-500">Instructor Assessment</p>
        </div>
        
        <div class="space-y-2">
          <p class="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Submitted By</p>
          <strong class="text-slate-800 text-sm block">${data.submittedBy}</strong>
          <p class="text-[11px] text-slate-500">Roll No: ${data.rollNumber}</p>
          <p class="text-[11px] text-slate-500">Class: ${data.className}</p>
        </div>
      </div>

      <!-- Footer metadata -->
      <div class="pt-8 text-xs text-slate-400 w-full flex justify-between border-t border-slate-100">
        <span>Date: ${data.submissionDate}</span>
        <span>Generated via EduToolsHub</span>
      </div>

    </div>
  `;
}

function compileResultCardLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: ${size.logoSize}px; height: auto;">` : '';

  // Calculate percentages and grades
  let totalObtained = 0;
  let totalMax = 0;
  data.subjects.forEach(s => {
    totalObtained += parseFloat(s.obtained || 0);
    totalMax += parseFloat(s.total || 100);
  });

  const percentage = totalMax > 0 ? ((totalObtained / totalMax) * 100).toFixed(1) : 0;
  let grade = 'F';
  if (percentage >= 90) grade = 'A+';
  else if (percentage >= 80) grade = 'A';
  else if (percentage >= 70) grade = 'B';
  else if (percentage >= 60) grade = 'C';
  else if (percentage >= 50) grade = 'D';

  const headerHTML = `
    <div class="flex items-center justify-between border-b-2 pb-4 mb-6" style="border-color: ${theme.primary};">
      <div class="space-y-1 flex-1 text-center">
        <h1 class="text-2xl font-display font-bold uppercase" style="color: ${theme.primary};">${data.instituteName}</h1>
        <h2 class="text-xs font-semibold text-slate-500 uppercase">${data.examTitle}</h2>
        <div class="grid grid-cols-3 gap-2 text-xs text-slate-600 font-semibold max-w-xl mx-auto pt-2">
          <span>Student: ${data.studentName}</span>
          <span>Father: ${data.fatherName}</span>
          <span>Roll No: ${data.rollNumber}</span>
          <span>Class: ${data.className}</span>
          <span>Section: ${data.sectionName}</span>
        </div>
      </div>
      ${logoHTML}
    </div>
  `;

  const tableHTML = `
    <table class="w-full text-xs text-left border-collapse border border-slate-200 mt-4">
      <thead>
        <tr class="bg-slate-100 text-slate-700">
          <th class="p-2 border border-slate-200">Subject Name</th>
          <th class="p-2 border border-slate-200 text-center">Total Marks</th>
          <th class="p-2 border border-slate-200 text-center">Obtained Marks</th>
          <th class="p-2 border border-slate-200 text-center">Percentage</th>
        </tr>
      </thead>
      <tbody>
        ${data.subjects.map(s => {
          const sPct = s.total > 0 ? ((s.obtained / s.total) * 100).toFixed(0) : 0;
          return `
            <tr>
              <td class="p-2 border border-slate-200 font-semibold">${s.name}</td>
              <td class="p-2 border border-slate-200 text-center font-mono">${s.total}</td>
              <td class="p-2 border border-slate-200 text-center font-mono font-bold text-slate-800">${s.obtained}</td>
              <td class="p-2 border border-slate-200 text-center font-mono">${sPct}%</td>
            </tr>
          `;
        }).join('')}
        <tr class="bg-slate-50/80 font-bold text-slate-900 border-t-2 border-slate-300">
          <td class="p-2 border border-slate-200">TOTAL SUMMARY</td>
          <td class="p-2 border border-slate-200 text-center font-mono">${totalMax}</td>
          <td class="p-2 border border-slate-200 text-center font-mono text-blue-600">${totalObtained}</td>
          <td class="p-2 border border-slate-200 text-center font-mono text-emerald-600">${percentage}%</td>
        </tr>
      </tbody>
    </table>

    <div class="grid grid-cols-2 gap-4 mt-6">
      <div class="bg-blue-50 border border-blue-100 p-4 rounded-xl text-center space-y-1">
        <p class="text-[10px] text-blue-600 uppercase tracking-widest font-bold">Overall Grade</p>
        <strong class="text-3xl font-display font-extrabold text-blue-700">${grade}</strong>
      </div>
      <div class="bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-center space-y-1">
        <p class="text-[10px] text-emerald-600 uppercase tracking-widest font-bold">Status Assessment</p>
        <strong class="text-3xl font-display font-extrabold text-emerald-700">${percentage >= 50 ? 'PASSED' : 'FAILED'}</strong>
      </div>
    </div>

    <div class="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 italic">
      <strong>Teacher Remarks:</strong> ${data.remarks}
    </div>

    <!-- Signatures -->
    <div class="flex justify-between items-center pt-12 text-xs font-semibold text-slate-500">
      <div class="text-center w-40 border-t border-slate-300 pt-2">
        <p>${data.teacherSign}</p>
        <span class="text-[10px] text-slate-400">Class Teacher</span>
      </div>
      <div class="text-center w-40 border-t border-slate-300 pt-2">
        <p>${data.principalSign}</p>
        <span class="text-[10px] text-slate-400">Principal Sign</span>
      </div>
    </div>
  `;

  return headerHTML + tableHTML;
}

function compileCertificateLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: 78px; height: auto;" class="mx-auto mb-4">` : '';

  return `
    <div class="flex-grow flex flex-col justify-between items-center text-center p-12 border-[8px] rounded-3xl" style="border-color: ${theme.primary}; border-style: double;">
      <div class="space-y-4 w-full">
        ${logoHTML}
        <h1 class="text-xl font-display font-bold uppercase tracking-widest" style="color: ${theme.secondary};">${data.instituteName}</h1>
      </div>

      <div class="space-y-6 my-8">
        <h2 class="text-4xl font-display font-extrabold italic tracking-tight" style="color: ${theme.primary};">${data.certificateTitle}</h2>
        <p class="text-xs uppercase tracking-widest text-slate-400 font-bold">is hereby proudly awarded to</p>
        <h3 class="text-3xl font-display font-bold underline decoration-wavy decoration-amber-300 pb-1" style="color: ${theme.primary};">${data.recipientName}</h3>
        <p class="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed whitespace-pre-line">${data.awardReason}</p>
      </div>

      <div class="flex justify-between items-center w-full max-w-xl mx-auto pt-10 text-xs font-semibold text-slate-500 border-t border-slate-100">
        <div class="text-center">
          <p class="border-b border-slate-300 pb-1">${data.dateAwarded}</p>
          <span class="text-[9px] text-slate-400 uppercase">Date of Issue</span>
        </div>
        <div class="text-center">
          <p class="border-b border-slate-300 pb-1">${data.principalName}</p>
          <span class="text-[9px] text-slate-400 uppercase">Director / Principal</span>
        </div>
        <div class="text-center">
          <p class="border-b border-slate-300 pb-1">${data.coordinatorName}</p>
          <span class="text-[9px] text-slate-400 uppercase">Coordinator</span>
        </div>
      </div>
    </div>
  `;
}

function compileAttendanceLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: ${size.logoSize}px; height: auto;">` : '';

  return `
    <div class="flex items-center justify-between border-b pb-4 mb-4">
      <div>
        <h1 class="text-xl font-display font-bold" style="color: ${theme.primary};">${data.instituteName}</h1>
        <p class="text-xs text-slate-500 font-semibold mt-1">Class Attendance Sheet (${data.monthYear})</p>
        <div class="flex gap-4 text-xs font-semibold text-slate-500 mt-2">
          <span>Teacher: ${data.teacherName}</span>
          <span>Class: ${data.className}</span>
          <span>Date: ${data.currentDate}</span>
        </div>
      </div>
      ${logoHTML}
    </div>

    <table class="w-full text-xs text-left border-collapse border border-slate-200">
      <thead>
        <tr class="bg-slate-100 text-slate-700">
          <th class="p-2 border border-slate-200 w-12 text-center">Roll</th>
          <th class="p-2 border border-slate-200">Student Name</th>
          <th class="p-2 border border-slate-200 w-20 text-center">Status</th>
          <th class="p-2 border border-slate-200">Remarks / Signature</th>
        </tr>
      </thead>
      <tbody>
        ${data.students.map(s => `
          <tr>
            <td class="p-2 border border-slate-200 text-center font-mono">${s.roll}</td>
            <td class="p-2 border border-slate-200 font-semibold text-slate-800">${s.name}</td>
            <td class="p-2 border border-slate-200 text-center">
              <div class="flex justify-center gap-1">
                <span class="px-1.5 py-0.5 bg-emerald-100 text-emerald-800 text-[9px] font-bold rounded-md">P</span>
                <span class="px-1.5 py-0.5 bg-rose-50 text-rose-300 text-[9px] font-bold rounded-md">A</span>
                <span class="px-1.5 py-0.5 bg-amber-50 text-amber-300 text-[9px] font-bold rounded-md">L</span>
              </div>
            </td>
            <td class="p-2 border border-slate-200 text-slate-400 italic text-[11px]">${s.remarks || '____________________'}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function compileAdmissionLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: ${size.logoSize}px; height: auto;">` : '';

  return `
    <div class="flex items-center justify-between border-b pb-4 mb-6">
      <div>
        <h1 class="text-xl font-display font-bold uppercase" style="color: ${theme.primary};">${data.instituteName}</h1>
        <p class="text-xs font-bold text-slate-400 mt-1">Student Admission Application Form - ${data.session}</p>
        <p class="text-[11px] text-slate-500 font-medium">Contact: ${data.phone}</p>
      </div>
      ${logoHTML}
    </div>

    <div class="border p-4 rounded-2xl space-y-4 bg-slate-50/50 mb-6 text-xs">
      <h3 class="font-bold text-slate-700 uppercase pb-1 border-b">1. Admission Course details</h3>
      <div class="grid grid-cols-2 gap-4">
        <div><strong>Course/Class Applied:</strong> ${data.classApplied}</div>
        <div><strong>Address:</strong> ${data.address}</div>
        <div><strong>Guardian Name:</strong> ${data.guardianName}</div>
        <div><strong>Guardian Phone:</strong> ${data.guardianPhone}</div>
      </div>
    </div>

    <div class="border p-4 rounded-2xl space-y-4 mb-6 text-xs">
      <h3 class="font-bold text-slate-700 uppercase pb-1 border-b">2. Candidate Information</h3>
      <div class="grid grid-cols-2 gap-4">
        ${data.studentInfo.map(x => `<div><strong>${x.label}:</strong> ${x.value}</div>`).join('')}
      </div>
    </div>

    <div class="border p-4 rounded-2xl space-y-4 text-xs">
      <h3 class="font-bold text-slate-700 uppercase pb-1 border-b">3. Required Documents checklist</h3>
      <ul class="space-y-2">
        ${data.requiredDocs.map(x => `
          <li class="flex items-center gap-2">
            <span class="w-3.5 h-3.5 border border-slate-400 rounded flex items-center justify-center font-mono font-bold text-[10px] text-emerald-600">${x.checked ? '✓' : ''}</span>
            <span>${x.docName}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `;
}

function compileTimetableLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: ${size.logoSize}px; height: auto;">` : '';

  return `
    <div class="flex items-center justify-between border-b pb-4 mb-6">
      <div>
        <h1 class="text-xl font-display font-bold uppercase" style="color: ${theme.primary};">${data.instituteName}</h1>
        <p class="text-xs text-slate-500 font-semibold mt-1">Class Timetable Schedule - ${data.session}</p>
        <p class="text-xs text-slate-500 font-semibold">Active: ${data.className}</p>
      </div>
      ${logoHTML}
    </div>

    <table class="w-full text-xs text-left border-collapse border border-slate-200">
      <thead>
        <tr class="bg-slate-100 text-slate-700">
          <th class="p-2 border border-slate-200">Day</th>
          <th class="p-2 border border-slate-200">Time / Period</th>
          <th class="p-2 border border-slate-200">Subject Name</th>
          <th class="p-2 border border-slate-200">Teacher</th>
          <th class="p-2 border border-slate-200">Room</th>
        </tr>
      </thead>
      <tbody>
        ${data.periods.map(p => `
          <tr>
            <td class="p-2 border border-slate-200 font-bold text-slate-800">${p.day}</td>
            <td class="p-2 border border-slate-200 font-mono text-slate-500">${p.time}</td>
            <td class="p-2 border border-slate-200 font-semibold" style="color: ${theme.primary};">${p.subject}</td>
            <td class="p-2 border border-slate-200 text-slate-600">${p.teacher}</td>
            <td class="p-2 border border-slate-200 text-slate-500">${p.room}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function compileDateSheetLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: ${size.logoSize}px; height: auto;">` : '';

  return `
    <div class="flex items-center justify-between border-b pb-4 mb-6">
      <div>
        <h1 class="text-xl font-display font-bold uppercase" style="color: ${theme.primary};">${data.instituteName}</h1>
        <p class="text-xs text-slate-500 font-semibold mt-1">${data.examTitle} Date Sheet</p>
        <p class="text-xs text-slate-400 font-mono uppercase tracking-wider">${data.className} | ${data.session}</p>
      </div>
      ${logoHTML}
    </div>

    <table class="w-full text-xs text-left border-collapse border border-slate-200 mb-6">
      <thead>
        <tr class="bg-slate-100 text-slate-700">
          <th class="p-2 border border-slate-200">Date</th>
          <th class="p-2 border border-slate-200">Day</th>
          <th class="p-2 border border-slate-200">Subject / Paper</th>
          <th class="p-2 border border-slate-200">Time</th>
          <th class="p-2 border border-slate-200">Room</th>
        </tr>
      </thead>
      <tbody>
        ${data.exams.map(e => `
          <tr>
            <td class="p-2 border border-slate-200 font-mono font-semibold">${e.date}</td>
            <td class="p-2 border border-slate-200 font-semibold text-slate-700">${e.day}</td>
            <td class="p-2 border border-slate-200 font-bold" style="color: ${theme.primary};">${e.subject}</td>
            <td class="p-2 border border-slate-200 font-mono text-slate-500">${e.time}</td>
            <td class="p-2 border border-slate-200 text-slate-500">${e.room}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="bg-slate-50 border p-4 rounded-xl text-xs text-slate-600">
      <strong>Special Exam Rules:</strong>
      <p class="whitespace-pre-line mt-1">${data.instructions}</p>
    </div>
  `;
}

function compileNotesCoverLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: 86px; height: auto;" class="mx-auto mb-6">` : '';

  return `
    <div class="flex-grow flex flex-col justify-between items-center text-center p-8 border-4 border-dashed rounded-3xl" style="border-color: ${theme.primary};">
      <div class="w-full space-y-3">
        ${logoHTML}
        <h1 class="text-xl font-display font-extrabold" style="color: ${theme.primary};">${data.instituteName}</h1>
      </div>

      <div class="my-8 w-full space-y-4">
        <h2 class="text-3xl font-display font-extrabold leading-tight text-slate-900">${data.title}</h2>
        <h3 class="text-lg font-semibold uppercase tracking-widest" style="color: ${theme.primary};">${data.subject}</h3>
        <p class="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">${data.subtitle}</p>
      </div>

      <div class="border-y py-4 w-full text-xs font-semibold text-slate-600 grid grid-cols-3 gap-2">
        <span>Student: ${data.studentName}</span>
        <span>Class: ${data.className}</span>
        <span>Teacher: ${data.teacherName}</span>
      </div>

      <div class="w-full text-left mt-6">
        <h4 class="text-xs font-bold uppercase tracking-wider mb-2" style="color: ${theme.primary};">Table of Contents Highlights</h4>
        <ul class="list-disc pl-5 space-y-1 text-[11px] text-slate-500 font-medium">
          ${data.units.map(u => `<li>${u.name}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

function compilePracticalFileLayout(data, temp, theme, size) {
  const logoHTML = data.logo ? `<img src="${data.logo}" style="width: 86px; height: auto;" class="mx-auto mb-6">` : '';

  return `
    <div class="flex-grow flex flex-col justify-between items-center text-center p-8 border-[6px] border-double rounded-3xl" style="border-color: ${theme.primary};">
      <div class="w-full space-y-3">
        ${logoHTML}
        <h1 class="text-lg font-display font-extrabold" style="color: ${theme.primary};">${data.instituteName}</h1>
      </div>

      <div class="my-8 w-full space-y-4">
        <h2 class="text-2xl font-display font-extrabold leading-tight text-slate-900">${data.title}</h2>
        <h3 class="text-md font-semibold tracking-wider uppercase text-slate-400">Laboratory Practical Journal</h3>
        <h4 class="text-base font-bold" style="color: ${theme.primary};">${data.subject}</h4>
      </div>

      <div class="grid grid-cols-2 gap-4 text-left w-full max-w-md mx-auto text-xs bg-slate-50 border p-4 rounded-xl">
        <div><strong>Student Name:</strong> ${data.studentName}</div>
        <div><strong>Roll Number:</strong> ${data.rollNumber}</div>
        <div><strong>Class/Dept:</strong> ${data.className}</div>
        <div><strong>Supervisor:</strong> ${data.teacherName}</div>
        <div class="col-span-2"><strong>Session:</strong> ${data.session}</div>
      </div>

      <div class="w-full text-left mt-6">
        <h4 class="text-xs font-bold uppercase tracking-wider mb-2" style="color: ${theme.primary};">Index of Completed Experiments</h4>
        <ol class="list-decimal pl-5 space-y-1 text-[11px] text-slate-500">
          ${data.experiments.map(e => `<li>${e.name}</li>`).join('')}
        </ol>
      </div>
    </div>
  `;
}


/**
 * ----------------- EXPORT / CONVERSION ENGINE -----------------
 */

async function prepareSheetForExport() {
  const sheet = document.getElementById('a4-document-sheet');
  const oldTransform = sheet.style.transform;
  const oldLigatures = sheet.style.fontVariantLigatures;
  const oldLetterSpacing = sheet.style.letterSpacing;
  
  // Ensure all custom Google Fonts are fully parsed and ready for rendering
  try {
    await document.fonts.ready;
  } catch (e) {
    console.warn('Fonts ready check failed:', e);
  }

  // Temporarily reset transform/scale to 100% so html2canvas extracts actual full layout crisp and clear
  // Also normalize ligatures and letter spacing to avoid squishing and overlapping text rendering bugs in html2canvas
  sheet.style.transform = 'none';
  sheet.style.fontVariantLigatures = 'none';
  sheet.style.letterSpacing = 'normal';
  
  // Wait a fraction to update CSS and let browser redraw/repaint at 100% scale
  await new Promise(r => setTimeout(r, 150));

  return () => {
    sheet.style.transform = oldTransform;
    sheet.style.fontVariantLigatures = oldLigatures;
    sheet.style.letterSpacing = oldLetterSpacing;
  };
}

/**
 * PDF Export using jsPDF and html2canvas at high DPI
 */
async function exportToPDF() {
  const btn = document.getElementById('btn-export-pdf');
  const restoreBtnHTML = btn.innerHTML;
  btn.innerHTML = '<span class="animate-pulse">Generating PDF...</span>';

  try {
    const restoreScale = await prepareSheetForExport();
    const sheet = document.getElementById('a4-document-sheet');
    
    // Convert to high DPI canvas with explicit scroll resets to avoid crop offset bugs
    const canvas = await html2canvas(sheet, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      scrollX: 0,
      scrollY: 0
    });

    restoreScale();

    const imgData = canvas.toDataURL('image/png'); // Lossless PNG prevents blurred text/artifacts!
    const { jsPDF } = window.jspdf;

    const orientation = docSizeSettings.orientation;
    const format = docSizeSettings.size;
    const pdf = new jsPDF({
      orientation: orientation,
      unit: 'pt',
      format: format
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Preserve original aspect ratio to prevent vertical squishing or horizontal stretching
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // Page 1
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Subsequent pages (if content length overflows a single page height)
    while (heightLeft >= 1) { // 1pt tolerance threshold prevents empty trailing pages due to rounding
      pdf.addPage();
      position = heightLeft - imgHeight;
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    pdf.save(`edutools_${activeToolId}_${Date.now()}.pdf`);

    // Redirect to download-complete.html
    showToast('Download started! Redirecting...');
    setTimeout(() => {
      window.location.href = 'download-complete.html';
    }, 1200);

  } catch (err) {
    console.error(err);
    showToast('PDF Export failed. Please retry.');
  } finally {
    btn.innerHTML = restoreBtnHTML;
  }
}

/**
 * PNG Export
 */
async function exportToPNG() {
  const btn = document.getElementById('btn-export-png');
  const restoreBtnHTML = btn.innerHTML;
  btn.innerHTML = '<span class="animate-pulse">Processing...</span>';

  try {
    const restoreScale = await prepareSheetForExport();
    const sheet = document.getElementById('a4-document-sheet');

    const canvas = await html2canvas(sheet, {
      scale: 2.5,
      useCORS: true,
      logging: false,
      scrollX: 0,
      scrollY: 0
    });

    restoreScale();

    const imgData = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `edutools_${activeToolId}_${Date.now()}.png`;
    link.href = imgData;
    link.click();

    setTimeout(() => {
      window.location.href = 'download-complete.html';
    }, 1200);

  } catch (err) {
    console.error(err);
    showToast('PNG Export failed.');
  } finally {
    btn.innerHTML = restoreBtnHTML;
  }
}

/**
 * JPG Export
 */
async function exportToJPG() {
  const btn = document.getElementById('btn-export-jpg');
  const restoreBtnHTML = btn.innerHTML;
  btn.innerHTML = '<span class="animate-pulse">Processing...</span>';

  try {
    const restoreScale = await prepareSheetForExport();
    const sheet = document.getElementById('a4-document-sheet');

    const canvas = await html2canvas(sheet, {
      scale: 2.5,
      useCORS: true,
      logging: false,
      scrollX: 0,
      scrollY: 0
    });

    restoreScale();

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    const link = document.createElement('a');
    link.download = `edutools_${activeToolId}_${Date.now()}.jpg`;
    link.href = imgData;
    link.click();

    setTimeout(() => {
      window.location.href = 'download-complete.html';
    }, 1200);

  } catch (err) {
    console.error(err);
    showToast('JPG Export failed.');
  } finally {
    btn.innerHTML = restoreBtnHTML;
  }
}

/**
 * Native Print Option
 */
function triggerPrint() {
  window.print();
}
