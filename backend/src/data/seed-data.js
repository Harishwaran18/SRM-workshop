export const stats = [
  { key: 'students', label: 'Students', value: 15000, suffix: '+', displayOrder: 1 },
  { key: 'faculty', label: 'Faculty', value: 500, suffix: '+', displayOrder: 2 },
  { key: 'programs', label: 'Programs', value: 30, suffix: '+', displayOrder: 3 },
  { key: 'legacy', label: 'Legacy', value: 40, suffix: ' Yrs', displayOrder: 4 },
  { key: 'placement_rate', label: 'Placement Rate', value: 96, suffix: '%', displayOrder: 5 },
  { key: 'recruiters', label: 'Recruiters', value: 250, suffix: '+', displayOrder: 6 },
  { key: 'highest_package', label: 'Highest Package', value: 12.5, suffix: ' LPA', displayOrder: 7 },
  { key: 'research_projects', label: 'Funded Projects', value: 200, suffix: '+', displayOrder: 8 }
];

export const programs = [
  {
    slug: 'btech-computer-science-engineering',
    title: 'Computer Science & Engineering',
    level: 'B.Tech',
    category: 'eng',
    durationYears: 4,
    seats: 180,
    summary:
      'AI/ML, Cybersecurity, Cloud Computing, Data Science, Full-Stack Development, Blockchain',
    specializations: ['AI/ML', 'Cybersecurity', 'Cloud Computing', 'Data Science', 'Blockchain'],
    entranceExams: ['TNEA', 'SRMJEEE', 'Direct'],
    imageSeed: 'btech-cse',
    badge: 'Popular'
  },
  {
    slug: 'btech-electronics-communication',
    title: 'Electronics & Communication',
    level: 'B.Tech',
    category: 'eng',
    durationYears: 4,
    seats: 120,
    summary: 'VLSI Design, IoT Systems, Signal Processing, Embedded Systems, 5G Technologies',
    specializations: ['VLSI Design', 'IoT Systems', 'Signal Processing', 'Embedded Systems', '5G'],
    entranceExams: ['TNEA', 'SRMJEEE'],
    imageSeed: 'btech-ece'
  },
  {
    slug: 'btech-information-technology',
    title: 'Information Technology',
    level: 'B.Tech',
    category: 'eng',
    durationYears: 4,
    seats: 120,
    summary:
      'DevOps, UI/UX Engineering, Enterprise Software, Digital Transformation, Blockchain',
    specializations: ['DevOps', 'UI/UX Engineering', 'Enterprise Software', 'Blockchain'],
    entranceExams: ['TNEA', 'SRMJEEE'],
    imageSeed: 'btech-it'
  },
  {
    slug: 'btech-electrical-electronics',
    title: 'Electrical & Electronics',
    level: 'B.Tech',
    category: 'eng',
    durationYears: 4,
    seats: 60,
    summary:
      'Power Systems, Renewable Energy, Smart Grid, Industrial Automation, Electric Vehicles',
    specializations: ['Power Systems', 'Renewable Energy', 'Smart Grid', 'Electric Vehicles'],
    entranceExams: ['TNEA'],
    imageSeed: 'btech-eee'
  },
  {
    slug: 'btech-mechanical-engineering',
    title: 'Mechanical Engineering',
    level: 'B.Tech',
    category: 'eng',
    durationYears: 4,
    seats: 60,
    summary:
      'CAD/CAM, Robotics, 3D Printing, Automotive Engineering, Mechatronics, Thermal Engineering',
    specializations: ['CAD/CAM', 'Robotics', '3D Printing', 'Mechatronics', 'Thermal Engineering'],
    entranceExams: ['TNEA', 'SRMJEEE'],
    imageSeed: 'btech-mech'
  },
  {
    slug: 'mtech-computer-science-engineering',
    title: 'Computer Science & Engineering',
    level: 'M.Tech',
    category: 'eng',
    durationYears: 2,
    seats: 18,
    summary: 'Advanced AI, Distributed Systems, High-Performance Computing, Network Security',
    specializations: ['Advanced AI', 'Distributed Systems', 'HPC', 'Network Security'],
    entranceExams: ['TANCET', 'GATE'],
    imageSeed: 'mtech-cs'
  },
  {
    slug: 'mba',
    title: 'Master of Business Administration',
    level: 'MBA',
    category: 'mgt',
    durationYears: 2,
    seats: 240,
    summary:
      'Finance, Marketing, HR, Operations, Fintech, Business Analytics, International Business, Digital Marketing',
    specializations: ['Finance', 'Marketing', 'HR', 'Operations', 'Business Analytics', 'Fintech'],
    entranceExams: ['CAT', 'MAT', 'TANCET', 'Direct'],
    imageSeed: 'mba-gen',
    badge: 'Flagship'
  },
  {
    slug: 'bba',
    title: 'Bachelor of Business Administration',
    level: 'BBA',
    category: 'mgt',
    durationYears: 3,
    seats: 120,
    summary:
      'Digital Marketing, Entrepreneurship, Brand Management, E-Commerce, Startup Leadership',
    specializations: ['Digital Marketing', 'Entrepreneurship', 'Brand Management', 'E-Commerce'],
    entranceExams: ['Merit-Based'],
    imageSeed: 'bba-vada'
  },
  {
    slug: 'bdes-ux-design',
    title: 'UX Design & Interaction Design',
    level: 'B.Des',
    category: 'des',
    durationYears: 4,
    seats: 60,
    summary:
      'Human-Computer Interaction, Design Thinking, Service Design, Motion Graphics, AR/VR Design',
    specializations: ['HCI', 'Design Thinking', 'Service Design', 'Motion Graphics', 'AR/VR'],
    entranceExams: ['UCEED', 'Portfolio'],
    imageSeed: 'bdes-ux-vada'
  },
  {
    slug: 'bsc-physics-chemistry-mathematics',
    title: 'Physics / Chemistry / Mathematics',
    level: 'B.Sc',
    category: 'sci',
    durationYears: 3,
    seats: 60,
    summary: 'Research-oriented with advanced lab access and industry internship pathways.',
    specializations: ['Physics', 'Chemistry', 'Mathematics'],
    entranceExams: ['Merit-Based'],
    imageSeed: 'bsc-phy-vada'
  },
  {
    slug: 'ba-english-literature-communication',
    title: 'English Literature & Communication',
    level: 'BA',
    category: 'sci',
    durationYears: 3,
    seats: 40,
    summary:
      'Creative Writing, Journalism, Media Studies, Corporate Communication, Content Strategy',
    specializations: ['Creative Writing', 'Journalism', 'Media Studies', 'Content Strategy'],
    entranceExams: ['Merit-Based'],
    imageSeed: 'ba-english-vada'
  },
  {
    slug: 'msc-data-science-analytics',
    title: 'Data Science & Analytics',
    level: 'M.Sc',
    category: 'sci',
    durationYears: 2,
    seats: 30,
    summary:
      'Statistical Modeling, Big Data, Machine Learning, Business Intelligence, Research Methods',
    specializations: ['Statistical Modeling', 'Big Data', 'Machine Learning', 'Business Intelligence'],
    entranceExams: ['Merit-Based'],
    imageSeed: 'msc-data-vada'
  }
];

export const recruiters = [
  { name: 'TCS', sector: 'IT Services', hires: 186 },
  { name: 'Infosys', sector: 'IT Services', hires: 142 },
  { name: 'Cognizant', sector: 'IT Services', hires: 128 },
  { name: 'Accenture', sector: 'Consulting', hires: 96 },
  { name: 'Wipro', sector: 'IT Services', hires: 84 },
  { name: 'Deloitte', sector: 'Consulting', hires: 61 },
  { name: 'Amazon', sector: 'E-Commerce', hires: 18 },
  { name: 'Microsoft', sector: 'Product Engineering', hires: 9 },
  { name: 'Zoho', sector: 'Product Engineering', hires: 54 },
  { name: 'Freshworks', sector: 'SaaS', hires: 37 },
  { name: 'Bosch', sector: 'Manufacturing', hires: 29 },
  { name: 'Hyundai', sector: 'Automotive', hires: 24 },
  { name: 'PayPal', sector: 'Fintech', hires: 7 },
  { name: 'Cisco', sector: 'Networking', hires: 11 },
  { name: 'L&T Technology Services', sector: 'Engineering R&D', hires: 48 }
];

export const placementOffers = [
  { studentLabel: 'CSE 2025', company: 'Microsoft', role: 'Software Engineer', packageLpa: 12.5, year: 2025 },
  { studentLabel: 'CSE 2025', company: 'Amazon', role: 'SDE-1', packageLpa: 11.8, year: 2025 },
  { studentLabel: 'IT 2025', company: 'PayPal', role: 'Software Engineer', packageLpa: 10.6, year: 2025 },
  { studentLabel: 'ECE 2025', company: 'Cisco', role: 'Network Engineer', packageLpa: 8.4, year: 2025 },
  { studentLabel: 'MBA 2025', company: 'Deloitte', role: 'Business Analyst', packageLpa: 9.2, year: 2025 },
  { studentLabel: 'CSE 2024', company: 'Zoho', role: 'Member Technical Staff', packageLpa: 8.0, year: 2024 }
];

export const researchCenters = [
  { name: 'Centre for AI & Data Science', focus: 'Applied machine learning, computer vision and trustworthy AI', established: 2019 },
  { name: 'Cyber Security Research Lab', focus: 'Network forensics, zero-trust systems and secure software', established: 2018 },
  { name: 'IoT & Embedded Systems Centre', focus: 'Edge computing, smart sensing and industrial IoT', established: 2017 },
  { name: 'Renewable Energy Centre', focus: 'Solar forecasting, storage systems and smart grids', established: 2015 },
  { name: 'VLSI Design Centre', focus: 'Low-power ASIC design, verification and SoC prototyping', established: 2014 },
  { name: 'Robotics & Automation Lab', focus: 'Autonomous navigation, cobots and digital twins', established: 2020 },
  { name: 'Materials & Nanotechnology Centre', focus: 'Advanced materials, coatings and characterization', established: 2012 },
  { name: 'Centre for Design & Human Factors', focus: 'Interaction design, accessibility and usability research', established: 2021 }
];

export const researchProjects = [
  { title: 'Explainable AI for Clinical Decision Support', fundingAgency: 'DST-SERB', amountLakh: 42.5, year: 2025, status: 'ongoing' },
  { title: 'Zero-Trust Architecture for Campus Networks', fundingAgency: 'MeitY', amountLakh: 28, year: 2024, status: 'ongoing' },
  { title: 'Solar Irradiance Forecasting with Satellite Data', fundingAgency: 'MNRE', amountLakh: 19.6, year: 2024, status: 'completed' },
  { title: 'Low-Power SoC for Edge Vision', fundingAgency: 'AICTE', amountLakh: 15.2, year: 2023, status: 'ongoing' },
  { title: 'Digital Twin for Manufacturing Lines', fundingAgency: 'Industry Consortium', amountLakh: 36, year: 2025, status: 'ongoing' },
  { title: 'Assistive Robotics for Elder Care', fundingAgency: 'ICMR', amountLakh: 22.4, year: 2023, status: 'completed' }
];

export const news = [
  { title: 'Admissions Open 2025-26', icon: 'bell', publishedAt: '2025-11-01', isFeatured: 1 },
  { title: 'Student wins National Hackathon 2025', icon: 'trophy', publishedAt: '2025-10-18', isFeatured: 1 },
  { title: 'New MoU with TU Munich', icon: 'globe', publishedAt: '2025-10-05', isFeatured: 1 },
  { title: '96% Placement - 12.5 LPA Highest', icon: 'briefcase', publishedAt: '2025-09-22', isFeatured: 1 },
  { title: 'Aarush 2025 registrations open', icon: 'calendar', publishedAt: '2025-09-10', isFeatured: 1 },
  { title: 'NAAC A++ accreditation renewed', icon: 'award', publishedAt: '2025-08-15', isFeatured: 0 }
];

export const events = [
  { title: 'Aarush 2027 - Annual Cultural Festival', category: 'Culture', eventDate: '2027-02-13', location: 'Main Campus Grounds', description: 'Three days of music, dance, theatre and creative showcases.' },
  { title: 'HackVada 2027 - 36 Hour Hackathon', category: 'Technology', eventDate: '2027-01-23', location: 'Innovation Centre', description: 'Build solutions for smart cities with mentors from industry.' },
  { title: 'Industry Connect - Product Engineering', category: 'Career', eventDate: '2027-01-15', location: 'Auditorium', description: 'Talks and interviews with product engineering leaders.' },
  { title: 'Research Colloquium on Trustworthy AI', category: 'Research', eventDate: '2026-12-18', location: 'Seminar Hall B', description: 'Faculty and PhD scholars present current work.' },
  { title: 'Open Campus Day', category: 'Admissions', eventDate: '2026-12-12', location: 'Vadapalani Campus', description: 'Guided tours, programme briefings and admission counselling.' }
];

export const admissionDates = [
  { event: 'SRMJEEE Registration', startDate: 'Nov 2024', endDate: 'Mar 2025', status: 'closed', displayOrder: 1 },
  { event: 'SRMJEEE Exam', startDate: 'Apr 2025', endDate: 'Apr 2025', status: 'upcoming', displayOrder: 2 },
  { event: 'Counseling Phase 1', startDate: 'May 2025', endDate: 'Jun 2025', status: 'scheduled', displayOrder: 3 },
  { event: 'Direct Admissions', startDate: 'Apr 2025', endDate: 'Jul 2025', status: 'open', displayOrder: 4 },
  { event: 'Session Begins', startDate: 'Aug 2025', endDate: null, status: 'scheduled', displayOrder: 5 }
];

export const fees = [
  { program: 'B.Tech CSE', perYear: 'Rs.2.50 L', total: 'Rs.10.00 L', displayOrder: 1 },
  { program: 'B.Tech ECE/IT', perYear: 'Rs.2.25 L', total: 'Rs.9.00 L', displayOrder: 2 },
  { program: 'B.Tech EEE/Mech', perYear: 'Rs.2.00 L', total: 'Rs.8.00 L', displayOrder: 3 },
  { program: 'MBA', perYear: 'Rs.3.50 L', total: 'Rs.7.00 L', displayOrder: 4 },
  { program: 'B.Des', perYear: 'Rs.2.75 L', total: 'Rs.11.00 L', displayOrder: 5 },
  { program: 'B.Sc / BA', perYear: 'Rs.1.20 L', total: 'Rs.3.60 L', displayOrder: 6 },
  { program: 'Hostel (AC)', perYear: 'Rs.1.80 L', total: null, displayOrder: 7 }
];

export const facilities = [
  { name: 'AI-Powered Smart Classrooms', category: 'Learning', description: '120+ rooms with 4K displays, real-time analytics, IoT climate control and adaptive lighting.', imageSeed: 'smart-class-vada-campus', displayOrder: 1 },
  { name: 'Robotics & AI Lab', category: 'R&D', description: 'Autonomous systems, cobots and GPU workstations for applied AI projects.', imageSeed: 'robotics-lab-vada-camp', displayOrder: 2 },
  { name: 'Digital Library', category: 'Knowledge', description: 'Two lakh volumes, research databases and 24/7 digital reading rooms.', imageSeed: 'library-digital-vada', displayOrder: 3 },
  { name: 'Multi-Sport Complex', category: 'Sports', description: 'Cricket, football, basketball, swimming and a fully equipped gym.', imageSeed: 'sports-complex-vada', displayOrder: 4 },
  { name: 'Premium Hostels', category: 'Residential', description: 'AC rooms, mess, laundry and 24/7 security for 2000+ residents.', imageSeed: 'hostel-premium-vada', displayOrder: 5 },
  { name: 'Grand Auditorium', category: 'Events', description: '2000-seat auditorium with Dolby sound and LED walls.', imageSeed: 'auditorium-grand-vada', displayOrder: 6 },
  { name: 'Innovation & Incubation Hub', category: 'Entrepreneurship', description: 'Startup mentoring, prototyping labs and seed funding support.', imageSeed: 'incubation-hub-vada', displayOrder: 7 },
  { name: 'Health & Wellness Centre', category: 'Wellbeing', description: 'On-campus clinic, counselling services and fitness programmes.', imageSeed: 'health-centre-vada', displayOrder: 8 }
];

export const faculty = [
  { name: 'Dr. Meera Krishnan', designation: 'Professor & Head', department: 'Computer Science', specialization: 'Machine Learning, Computer Vision', email: 'meera.k@srmuniv.ac.in', displayOrder: 1 },
  { name: 'Dr. Arvind Rao', designation: 'Professor', department: 'Electronics & Communication', specialization: 'VLSI Design, Embedded Systems', email: 'arvind.r@srmuniv.ac.in', displayOrder: 2 },
  { name: 'Dr. Kavitha Suresh', designation: 'Associate Professor', department: 'Management Studies', specialization: 'Business Analytics, Fintech', email: 'kavitha.s@srmuniv.ac.in', displayOrder: 3 },
  { name: 'Dr. Rohan Menon', designation: 'Associate Professor', department: 'Mechanical Engineering', specialization: 'Robotics, Digital Twins', email: 'rohan.m@srmuniv.ac.in', displayOrder: 4 },
  { name: 'Prof. Ananya Iyer', designation: 'Assistant Professor', department: 'Design', specialization: 'Interaction Design, Accessibility', email: 'ananya.i@srmuniv.ac.in', displayOrder: 5 },
  { name: 'Dr. Sameer Khan', designation: 'Professor', department: 'Physics', specialization: 'Materials Science, Nanotechnology', email: 'sameer.k@srmuniv.ac.in', displayOrder: 6 }
];

export const testimonials = [
  { author: 'Priya Nair', role: 'B.Tech CSE, 2025', quote: 'The project-based curriculum and industry mentors helped me land a product engineering role before graduation.', rating: 5, displayOrder: 1 },
  { author: 'Karthik Raman', role: 'MBA, 2024', quote: 'The placement cell ran mock interviews every month. The analytics specialisation was directly useful at work.', rating: 5, displayOrder: 2 },
  { author: 'Fatima Sheikh', role: 'B.Des UX, 2025', quote: 'Studio culture here is exceptional. We shipped real client work from the second year onwards.', rating: 5, displayOrder: 3 },
  { author: 'Vikram Desai', role: 'M.Tech CSE, 2024', quote: 'Faculty encouraged me to publish at an international conference. The research labs are genuinely open to students.', rating: 4, displayOrder: 4 }
];

export const milestones = [
  { year: 1985, title: 'Campus founded', description: 'SRM Vadapalani opens with three engineering programmes.', displayOrder: 1 },
  { year: 2002, title: 'Research programmes begin', description: 'First funded research centres and PhD cohorts launched.', displayOrder: 2 },
  { year: 2012, title: 'NAAC accreditation', description: 'Achieved NAAC A grade and expanded postgraduate offerings.', displayOrder: 3 },
  { year: 2018, title: 'Innovation hub', description: 'Incubation centre and industry-sponsored labs established.', displayOrder: 4 },
  { year: 2022, title: 'NAAC A++', description: 'Recognised among India\'s top-ranked private campuses.', displayOrder: 5 },
  { year: 2025, title: 'Global partnerships', description: 'New MoUs with TU Munich and leading industry research groups.', displayOrder: 6 }
];

export const curriculum = [
  { component: 'Core Curriculum', percentage: 60, description: 'Foundation courses, departmental core and laboratory work.', displayOrder: 1 },
  { component: 'Electives & Specializations', percentage: 20, description: 'Cross-disciplinary electives and domain specializations.', displayOrder: 2 },
  { component: 'Industry Integration', percentage: 15, description: 'Internships, live projects, industry visits and guest lectures.', displayOrder: 3 },
  { component: 'Holistic Development', percentage: 5, description: 'Sports, arts, community service, wellness and value education.', displayOrder: 4 }
];
