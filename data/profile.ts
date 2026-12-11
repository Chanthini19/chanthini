export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  institution: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  summary: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score?: string;
  thesis?: string;
}

export interface ResearchItem {
  id: number;
  kind: "patent" | "journal" | "conference" | "communicated";
  title: string;
  authors: string;
  venue: string;
  year: string;
  badge?: string;
  identifier?: string;
  url?: string;
}

export interface CertificationItem {
  title: string;
  provider: string;
  date: string;
}

export interface AchievementItem {
  title: string;
  detail: string;
  year?: string;
}

export interface ActivityItem {
  id: number;
  category: "Workshop & Conference" | "FDP & Webinar" | "Resource Person";
  title: string;
  organizer: string;
  date: string;
}

export interface ProfileLink {
  label: string;
  href: string;
}

export interface ProfileData {
  name: string;
  shortBrand: string;
  headline: string;
  institution: string;
  location: string;
  photo: {
    src: string;
    alt: string;
  };
  contact: {
    email: string;
    phone: string;
    location: string;
  };
  about: {
    greeting: string;
    objective: string;
    summary: string;
    badgeTitle: string;
    badgeSubtitle: string;
  };
  areasOfInterest: {
    title: string;
    description: string;
  }[];
  pillars: {
    title: string;
    description: string;
    metric: string;
  }[];
  skills: SkillGroup[];
  subjectsHandled: {
    programming: string[];
    theory: string[];
    projectGuidance: string;
  };
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ResearchItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  workshopsAndConferences: ActivityItem[];
  webinarsAndFdps: ActivityItem[];
  links: ProfileLink[];
}

export const profile: ProfileData = {
  name: "Dr. P. Chanthini",
  shortBrand: "Dr. Chanthini",
  headline: "Assistant Professor of Computer Applications & Ph.D. in Computer Science",
  institution: "SRMIST, College of Science and Humanities, Kattankulathur",
  location: "Chennai, Tamil Nadu",
  photo: {
    src: "/Chan.jpeg",
    alt: "Dr. P. Chanthini speaking at SRM Institute of Science and Technology",
  },
  contact: {
    email: "Chanthini19@gmail.com",
    phone: "9551473145",
    location: "Kattankulathur, Chennai, Tamil Nadu",
  },
  about: {
    greeting: "Hello, I'm",
    objective:
      "I am seeking a teaching position where I can utilize my knowledge of advanced teaching methods such as team learning and e-learning with an opportunity for continuous growth.",
    summary:
      "Holding a Ph.D. in Computer Science from the University of Madras, my academic career bridges higher-education instruction, student research mentorship across BCA, MCA, and MSc. ADS programs, and research in neural networks, bio-inspired optimization, and AI.",
    badgeTitle: "Ph.D. CS",
    badgeSubtitle: "University of Madras · SRMIST Faculty",
  },
  areasOfInterest: [
    {
      title: "Artificial Neural Network",
      description:
        "Self-organizing radial basis function networks, neural selection principles, and parallelized neural computation.",
    },
    {
      title: "Bio-inspired Computing",
      description:
        "Virtual models of basic brain functions, Neural Darwinism, and combinatorial inhibition for optimization problems.",
    },
    {
      title: "Internet of Things (IoT)",
      description:
        "Connected sensing architectures, AI-driven monitoring systems, and practical IoT classroom instruction.",
    },
    {
      title: "Artificial Intelligence",
      description:
        "Applied machine learning, computer vision, fuzzy decision-making systems, and generative AI pedagogy.",
    },
  ],
  pillars: [
    {
      title: "Teaching & Pedagogy",
      description:
        "Delivering programming and core computer science theory papers using team learning, e-learning, and flipped classroom methods.",
      metric: "15 Subjects Taught",
    },
    {
      title: "Research & Patents",
      description:
        "Publishing across SCOPUS-indexed, IEEE, and UGC-approved venues alongside two AI-driven Indian patent applications.",
      metric: "14 Publications & Patents",
    },
    {
      title: "Academic Mentorship",
      description:
        "Guiding BCA, MCA, and MSc. ADS student projects and serving as a Resource Person for faculty and student AI sessions.",
      metric: "BCA · MCA · MSc. ADS",
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["C", "C++", "Java", "Go", "OCTAVE", "SQL", "PLSQL"],
    },
    {
      category: "Web Designing",
      items: ["HTML", "CSS3", "PHP", ".NET"],
    },
    {
      category: "DBMS Packages",
      items: ["Oracle 8i", "MySQL"],
    },
    {
      category: "Operating Systems",
      items: ["Linux (Ubuntu)", "Windows XP"],
    },
  ],
  subjectsHandled: {
    programming: [
      "C",
      "C++",
      "Java",
      "Python",
      "VB",
      "Web Technology",
      "Android Application Development using Java",
    ],
    theory: [
      "Cloud Computing",
      "Operating System",
      "Computer Networks",
      "Digital Fundamentals",
      "Microprocessor",
      "DBMS",
      "E-Commerce",
      "Data Structures",
    ],
    projectGuidance: "Academic Project Guide for the students of BCA, MCA and MSc. ADS.",
  },
  experience: [
    {
      role: "Assistant Professor",
      institution: "Department of Computer Applications, SRMIST, College of Science and Humanities",
      location: "Kattankulathur, Chennai",
      period: "August 2022 – Present",
      isCurrent: true,
      summary:
        "Teaching undergraduate and postgraduate computer applications courses, guiding BCA/MCA/MSc. ADS academic projects, and conducting AI & cloud-computing research.",
    },
    {
      role: "Assistant Professor",
      institution: "D.R.B.C.C.C. Hindu College",
      location: "Pattabiram, Chennai",
      period: "November 2018 – July 2022",
      summary:
        "Taught core programming and computer science theory subjects while advancing research in neural network optimization models.",
    },
    {
      role: "Assistant Professor",
      institution: "D.R.B.C.C.C. Hindu College",
      location: "Pattabiram, Chennai",
      period: "June 2011 – July 2015",
      summary:
        "Delivered foundational computer science instruction and mentored student cohorts prior to pursuing full-time doctoral research.",
    },
  ],
  education: [
    {
      degree: "Ph.D. (Fulltime) Computer Science",
      institution: "University of Madras",
      year: "2019",
      thesis:
        "Biological Theory Inspired Virtual Models of Basic Brain Functions for Optimization Problems",
    },
    {
      degree: "M.Phil. Computer Science",
      institution: "University of Madras",
      year: "2011",
      score: "80%",
      thesis: "A Study on an Online Self-Organizing Radial Basis Function Neural Network",
    },
    {
      degree: "M.Sc. Computer Science",
      institution: "Jaya College of Arts and Science (Affiliated to University of Madras)",
      year: "2010",
      score: "85%",
    },
    {
      degree: "B.Sc. Computer Science",
      institution: "Jaya College of Arts and Science (Affiliated to University of Madras)",
      year: "2008",
      score: "82%",
    },
  ],
  projects: [
    {
      id: 6,
      kind: "patent",
      title: "AI Based Crop Monitoring, Maintaining and Disease Prediction",
      authors:
        "Ms. A. Chitra, Ms. G. Deepa, Dr. Florence Vijila S, Dr. P. Chanthini, Ms. R. Anitha, Ms. M. VendhaPriya, Dr. S. Malathi, Ms. V. Jayalakshmi",
      venue: "Intellectual Property India Patents",
      year: "24 Feb 2023",
      badge: "Patent Application",
      identifier: "App. No. 202341007553",
    },
    {
      id: 7,
      kind: "patent",
      title: "AI Powered Facial Recognition Systems Through Face Mask",
      authors: "Mrs. Venkata Ratna Prabha K, Dr. P. Chanthini, Dr. Dhananjay Mugle, Dr. R. Gopi",
      venue: "Intellectual Property India Patents (Patent Pending)",
      year: "11 May 2022",
      badge: "Patent Pending",
      identifier: "App. No. 364036-001",
    },
    {
      id: 1,
      kind: "communicated",
      title: "CF-AMR−SUBALGEBRA OF AMR−ALGEBRA",
      authors: "P. Muralikrishna, P. Hemavathi, P. Chanthini, R. Vinodkumar",
      venue: "Communicated",
      year: "Recent",
      badge: "Communicated",
    },
    {
      id: 3,
      kind: "conference",
      title: "Exploring Pedagogical Transformations",
      authors: "Hemanshu Pathak, P. Chanthini, Pal Krishna Rajendra, Saket Kumar Mishra",
      venue: "International Conference on Intelligent Computing (ICIC-23), SRMIST, Vadapalani",
      year: "Jan 2024",
      badge: "Conference",
    },
    {
      id: 2,
      kind: "conference",
      title: "Enhancing Data Security and Privacy in Cloud Computing for Smart Cities",
      authors: "G. Deepa, P. Chanthini, T. Vedhavalli, K. Bhavani K",
      venue:
        "International Conference on Cyber and Information Security (ICCIS), Dwaraka Doss Goverdhan Doss Vaishnav College",
      year: "Oct 2023",
      badge: "Conference",
      identifier: "ISBN: 978-93-94412-20-0",
    },
    {
      id: 4,
      kind: "journal",
      title: "Implementation of Neutrosophic AMR-Algebra",
      authors: "P. Chanthini, P. Hemavathi, P. Muralikrishna, R. Vinodkumar",
      venue: "Journal of Applied and Engineering Mathematics (JAEM)",
      year: "Accepted",
      badge: "Accepted Journal",
      identifier: "JAEM230505",
    },
    {
      id: 5,
      kind: "journal",
      title:
        "Implementation of Neutrosophic Bipolar Pentagonal Fuzzy Set on Multi-Criteria Decision-Making Scenario",
      authors: "P. Hemavathi, M. Muthumeenakshi, P. Chanthini, P. Muralikrishna, R. Vinodkumar",
      venue: "International Journal of Neutrosophic Science (IJNS), Vol. 19, No. 04, pp. 58–76",
      year: "2022",
      badge: "Journal · DOI",
      url: "https://doi.org/10.54216/IJNS.190405",
    },
    {
      id: 8,
      kind: "journal",
      title: "Selection of Multiple Solution Problems through Inhibition (Sum-of-Subsets)",
      authors: "K. Shyamala, P. Chanthini",
      venue: "International Journal of Applied Engineering Research, Vol. 13, pp. 15040–15046",
      year: "2018",
      badge: "UGC Approved",
    },
    {
      id: 9,
      kind: "journal",
      title:
        "Artificial Neural Network Model Adopting Combinatorial Inhibition Process in Multiple Solution Problems",
      authors: "Shyamala K., Chanthini P., Krishnan R., Murugan A.",
      venue: "International Journal of Engineering and Technology (UAE), 7 (3.4), pp. 167–173",
      year: "2018",
      badge: "SCOPUS Indexed",
    },
    {
      id: 10,
      kind: "journal",
      title: "Adoption of Combinatorial Graph for Inhibitory Process in Optimization Problems",
      authors: "Shyamala K., Chanthini P., Krishnan R., Murugan A.",
      venue: "International Journal of Applied Engineering Research, Vol. 13(13), pp. 11261–11266",
      year: "2018",
      badge: "UGC Approved",
    },
    {
      id: 11,
      kind: "conference",
      title: "A Novel Approach in Solving 0/1 Knapsack problem using Neural Selection Principle",
      authors: "K. Shyamala, P. Chanthini",
      venue:
        "IEEE International Conference on Power, Control, Signals and Instrumentation Engineering (ICPCSI-2017), Saveetha Engineering College, Chennai",
      year: "Sep 2017",
      badge: "IEEE Conference",
      identifier: "IEEE Catalog: 978-1-5386-0814-5",
    },
    {
      id: 12,
      kind: "journal",
      title: "Neural Darwinism Inspired Implementation of an Artificial Neural Network Model",
      authors: "P. Chanthini, Dr. K. Shyamala",
      venue: "International Journal of Control Theory and Applications, Vol. 10(23), pp. 7–16",
      year: "2017",
      badge: "SCOPUS Indexed",
    },
    {
      id: 13,
      kind: "journal",
      title: "A Survey on Parallelization of Neural Network using MPI and OpenMP",
      authors: "P. Chanthini, K. Shyamala",
      venue: "Indian Journal of Science and Technology, Vol. 9(19), pp. 1–7",
      year: "May 2016",
      badge: "SCOPUS Indexed",
    },
    {
      id: 14,
      kind: "conference",
      title: "A Study on an Online Self-Organizing Radial Basis Function Neural Network",
      authors: "P. Chanthini, A. Chitra",
      venue:
        "Proceedings (Vol. II) of 6th National Conference on Recent Applications in Computer Technologies (NCRACT'15), pp. 309–320",
      year: "2015",
      badge: "National Conference",
    },
  ],
  certifications: [
    {
      title: "Python for DataScience",
      provider: "NPTEL Online Certifications",
      date: "July – August 2022",
    },
    {
      title: "JAVA Multithreading",
      provider: "Udemy",
      date: "30 May 2017",
    },
    {
      title: "NeuroScience & Persuasion Psychology",
      provider: "Udemy",
      date: "27 May 2017",
    },
  ],
  achievements: [
    {
      title: "Dr. A.P.J. Abdul Kalam Award – 2023",
      detail: "Awarded in the category of Women of Excellence Award.",
      year: "2023",
    },
    {
      title: "University 3rd Rank",
      detail: "Secured University 3rd Rank in M.Sc. Computer Science.",
      year: "2010",
    },
    {
      title: "Best Outstanding Student",
      detail: "Certified as a Best Outstanding Student at PG Level.",
    },
  ],
  workshopsAndConferences: [
    {
      id: 1,
      category: "Workshop & Conference",
      title: "One Day Workshop of Intellectual Property Rights",
      organizer: "Intellectual Property Cell",
      date: "25 Jan 2020",
    },
    {
      id: 2,
      category: "Workshop & Conference",
      title:
        "Empowering the Colleges towards Excellence in Teaching-Learning, Research and Extension Activities",
      organizer: "Center for Research & IQAC with Former Vice-Chancellors of Karnataka",
      date: "31 Jan 2019",
    },
    {
      id: 3,
      category: "Workshop & Conference",
      title:
        "Paper Presentation: A Novel Approach in Solving 0/1 Knapsack problem using Neural Selection Principle",
      organizer: "IEEE ICPCSI, Saveetha Engineering College, Chennai",
      date: "21–22 Sep 2017",
    },
    {
      id: 4,
      category: "Workshop & Conference",
      title: "Two-Day Hands-on Workshop on Deep Learning for Computer Vision",
      organizer: "LIMCOS, Loyola College (Autonomous), Chennai",
      date: "2–3 Sep 2017",
    },
    {
      id: 5,
      category: "Workshop & Conference",
      title: "Improving Research Documentation with LaTeX",
      organizer: "PG & Research Dept. of Computer Science, Dr. Ambedkar Govt. Arts College",
      date: "20 Feb 2017",
    },
    {
      id: 6,
      category: "Workshop & Conference",
      title:
        "National Level Workshop: Effective Way of Writing Research Papers and Project Proposals",
      organizer: "Pallavan College of Engineering",
      date: "21 Jan 2017",
    },
    {
      id: 7,
      category: "Workshop & Conference",
      title: "Hadoop and Thesis Writing",
      organizer: "Dept. of Computer Science & Applications, Thiruthangal Nadar College, Chennai",
      date: "29 Jul 2016",
    },
    {
      id: 8,
      category: "Workshop & Conference",
      title:
        "Paper Presentation: A Survey on Parallelization of Neural Network using MPI and OpenMP",
      organizer: "ICRTCT, Institute of Distance Education, University of Madras",
      date: "22–23 Feb 2016",
    },
    {
      id: 9,
      category: "Workshop & Conference",
      title: "Research Methodology and Scientific Research Article Writing",
      organizer: "PG & Research Dept. of Computer Science, Dr. Ambedkar Govt. Arts College",
      date: "25 Sep 2015",
    },
  ],
  webinarsAndFdps: [
    {
      id: 1,
      category: "FDP & Webinar",
      title: "Mastering the Art of Designing Presentations with A.I",
      organizer: "Dept. of Computer Science, FSH, SRMIST, Kattankulathur",
      date: "13 Oct 2023",
    },
    {
      id: 2,
      category: "Resource Person",
      title: "Online Session: How to Use ChatGPT (Resource Person)",
      organizer: "Nazareth College of Arts and Science",
      date: "30 Sep 2023",
    },
    {
      id: 3,
      category: "FDP & Webinar",
      title: "One Week National Level FDP on Cloud Infrastructure (AWS)",
      organizer: "MEASI Institute of Information Technology, Brainovision & AICTE",
      date: "21–25 Aug 2023",
    },
    {
      id: 4,
      category: "FDP & Webinar",
      title: "Three Weeks National Level Workshop on Flipped Classroom Teaching Tools",
      organizer: "ESSGEE DIGISKILLS",
      date: "4–22 Jul 2023",
    },
    {
      id: 5,
      category: "FDP & Webinar",
      title: "Webinar on AI Tools for Academic Research",
      organizer: "Dept. of CSE, Jain Faculty of Engineering and Technology",
      date: "31 May 2023",
    },
    {
      id: 6,
      category: "FDP & Webinar",
      title: "Five Days FDP on Education 5.0",
      organizer: "Dept. of IT & Academic Staff College, Dr. M.G.R Educational and Research Institute",
      date: "15–19 May 2023",
    },
    {
      id: 7,
      category: "FDP & Webinar",
      title: "National Level FDP on The Art of Writing Research Paper",
      organizer: "IQAC & R&D Cell, Sri Balaji Arts and Science College, Chennai",
      date: "4 May 2023",
    },
    {
      id: 8,
      category: "FDP & Webinar",
      title: "Five Days International Virtual FDP on Disruptive Technology",
      organizer: "IQAC & Dept. of CS, Sri Kanyaka Parameshwari Arts and Science College for Women",
      date: "20–24 Mar 2023",
    },
    {
      id: 9,
      category: "FDP & Webinar",
      title: "5-Day Online FDP: Inculcating Universal Human Values in Technical Education",
      organizer: "All India Council for Technical Education (AICTE)",
      date: "30 Jan – 3 Feb 2023",
    },
    {
      id: 10,
      category: "FDP & Webinar",
      title: "5 Days Online National FDP: Deep Dive Into Cloud Computing – Case Studies & Industry Practices",
      organizer: "Dept. of Computer Applications, SRMIST CS&H",
      date: "13–17 Mar 2023",
    },
    {
      id: 11,
      category: "FDP & Webinar",
      title: "Faculty Empowerment Program on Python Made EASY",
      organizer: "IT Expert ITET Training",
      date: "18 Dec 2022",
    },
    {
      id: 12,
      category: "FDP & Webinar",
      title: "Faculty Training Program on Practical Introduction to IoT",
      organizer: "LIVE_WIRES CLUB, Dept. of Computer Applications, SRMIST CS&H",
      date: "22 Nov 2022",
    },
    {
      id: 13,
      category: "FDP & Webinar",
      title: "5-Day Online International FDP on Current Trends in Information Technology",
      organizer: "MEASI Institute of Information Technology",
      date: "26–30 Sep 2022",
    },
    {
      id: 14,
      category: "FDP & Webinar",
      title: "Two Weeks International Virtual PDP on Data Science: A Revelation of the Modern Digital Era",
      organizer: "Dept. of CSA (MCA), SRMIST Ramapuram Campus",
      date: "29 Aug – 10 Sep 2022",
    },
    {
      id: 15,
      category: "FDP & Webinar",
      title: "Two Days Inter-Collegiate Webinar on Knowledge Sharing and Expert Systems",
      organizer: "IQAC & Dept. of Computer Science",
      date: "29–30 Oct 2021",
    },
    {
      id: 16,
      category: "FDP & Webinar",
      title: "Relax, Rejuvenate and Refresh – Healthcare for Faculty",
      organizer: "Chennai National Arts and Science College",
      date: "7 Sep 2021",
    },
    {
      id: 17,
      category: "FDP & Webinar",
      title: "How Swiggy Chatbot Works?",
      organizer: "TechLearn",
      date: "3 Sep 2021",
    },
    {
      id: 18,
      category: "Resource Person",
      title: "Six Days FDP on Data Science and Big Data Analytics (Resource Person)",
      organizer: "PPG College of Arts and Science",
      date: "31 Aug 2021",
    },
    {
      id: 19,
      category: "FDP & Webinar",
      title: "Joint Online Two Weeks Certificate Program on Machine Learning for Computer Vision",
      organizer: "IIT Guwahati, MNIT Jaipur, NIT Patna & PDPM IIITDM Jabalpur",
      date: "1–12 Feb 2021",
    },
    {
      id: 20,
      category: "FDP & Webinar",
      title: "National Level Webinar on the New Normal",
      organizer: "Center for Research and Development, D.R.B.C.C.C Hindu College",
      date: "5 Jun 2020",
    },
    {
      id: 21,
      category: "FDP & Webinar",
      title: "Webinar on Roadmap for AI and ML Development",
      organizer: "Dept. of Computer Applications, D.R.B.C.C.C Hindu College",
      date: "3–4 Jun 2020",
    },
    {
      id: 22,
      category: "FDP & Webinar",
      title: "National Webinar on Easy Crack UGC NET/SET – Theory of Computation",
      organizer: "PG & Research Dept. of Computer Science, Dr. Ambedkar Govt. Arts College",
      date: "2 Jun 2020",
    },
    {
      id: 23,
      category: "FDP & Webinar",
      title: "National Webinar on Intelligence Automation in Infrastructure Services",
      organizer: "PG & Research Dept. of Computer Science",
      date: "31 May 2020",
    },
    {
      id: 24,
      category: "FDP & Webinar",
      title: "Python 3.4.3 Training (Spoken Tutorial Project, IIT Bombay)",
      organizer: "M.G.R College, Hosur & NMEICT, MHRD, Govt. of India",
      date: "29 May 2020",
    },
    {
      id: 25,
      category: "FDP & Webinar",
      title: "Webinar on Fit-4-Future Next-Gen Technologies",
      organizer: "IQAC & School of Computational Science",
      date: "26 May 2020",
    },
    {
      id: 26,
      category: "FDP & Webinar",
      title: "Webinar on AI-based Proctoring in Next Generation Education",
      organizer: "IQAC & School of Computational Science",
      date: "23 May 2020",
    },
    {
      id: 27,
      category: "FDP & Webinar",
      title: "Online Webinar on Cloud Computing",
      organizer: "Vidhya Giri College of Arts and Science",
      date: "23 May 2020",
    },
    {
      id: 28,
      category: "FDP & Webinar",
      title: "Webinar on Humanoid Robotics",
      organizer: "Dept. of Computer Applications & PG Dept. of Computer Science",
      date: "23 May 2020",
    },
    {
      id: 29,
      category: "FDP & Webinar",
      title: "Skycampus Season 6: Future Tech 2020 – Robotic Process Automation",
      organizer: "ICT Academy",
      date: "20 May 2020",
    },
    {
      id: 30,
      category: "FDP & Webinar",
      title: "Online FDP on Mobile Operating Systems",
      organizer: "Dept. of BCA – Shift I, Patrician College of Arts and Science, Chennai",
      date: "20 May 2020",
    },
    {
      id: 31,
      category: "FDP & Webinar",
      title: "Faculty Development Webinar on Cloud Services and REST Architecture Design",
      organizer: "Dept. of Computer Application – Shift II",
      date: "19 May 2020",
    },
    {
      id: 32,
      category: "FDP & Webinar",
      title: "Faculty Development Program on Joy of Python",
      organizer: "IQAC & School of Computational Science, Shri Shankarlal Sundarbai Shasun Jain College for Women",
      date: "18–24 May 2020",
    },
    {
      id: 33,
      category: "FDP & Webinar",
      title: "Webinar on Virtual Reality",
      organizer: "Depts. of Computer Science and Computer Applications",
      date: "15 May 2020",
    },
    {
      id: 34,
      category: "FDP & Webinar",
      title: "Webinar on The Role of VR & AR in Industry 4.0",
      organizer: "Dept. of Computer Science, Alagappa University, Karaikudi",
      date: "15 May 2020",
    },
    {
      id: 35,
      category: "FDP & Webinar",
      title: "Webinar on Artificial Intelligence and Its Applications",
      organizer: "Dept. of Computer Science",
      date: "13 May 2020",
    },
    {
      id: 36,
      category: "FDP & Webinar",
      title: "Webinar on Machine Learning Algorithms, Applications and Trends",
      organizer: "IQAC, School of Computational Science & CSI Chennai Chapter",
      date: "10 May 2020",
    },
    {
      id: 37,
      category: "FDP & Webinar",
      title: "National Level Technical Quiz 2020",
      organizer: "Dept. of Computer Applications, Sree Muthukumaraswamy College",
      date: "5 May 2020",
    },
  ],
  links: [],
};
