export interface CourseOption {
  label: string;
  category: string;
  fullName: string;
  technical: boolean;
}

export const TECHNICAL_AND_DEGREE_COURSES: CourseOption[] = [
  // Computer Applications & Software
  { label: 'BCA', category: 'Computer Applications', fullName: 'BCA (Bachelor of Computer Applications)', technical: true },
  { label: 'BCA AIML', category: 'Computer Applications', fullName: 'BCA in AI & Machine Learning', technical: true },
  { label: 'BCA Cloud & DevOps', category: 'Computer Applications', fullName: 'BCA in Cloud Computing & DevOps', technical: true },
  { label: 'BCA Data Science', category: 'Computer Applications', fullName: 'BCA in Data Science & Analytics', technical: true },
  { label: 'BCA Cyber Security', category: 'Computer Applications', fullName: 'BCA in Cyber Security & Forensics', technical: true },
  { label: 'MCA', category: 'Computer Applications', fullName: 'MCA (Master of Computer Applications)', technical: true },
  { label: 'MCA AIML', category: 'Computer Applications', fullName: 'MCA in AI & Machine Learning', technical: true },

  // Engineering & Technology (B.Tech / B.E.)
  { label: 'B.Tech', category: 'Engineering & Technology', fullName: 'B.Tech (Bachelor of Technology)', technical: true },
  { label: 'B.Tech CSE', category: 'Engineering & Technology', fullName: 'B.Tech Computer Science & Engineering', technical: true },
  { label: 'B.Tech AI & Data Science', category: 'Engineering & Technology', fullName: 'B.Tech AI & Data Science', technical: true },
  { label: 'B.Tech IT', category: 'Engineering & Technology', fullName: 'B.Tech Information Technology', technical: true },
  { label: 'B.Tech Cyber Security', category: 'Engineering & Technology', fullName: 'B.Tech Cyber Security', technical: true },
  { label: 'B.Tech Cloud Computing', category: 'Engineering & Technology', fullName: 'B.Tech Cloud Computing & Virtualization', technical: true },
  { label: 'B.Tech ECE', category: 'Engineering & Technology', fullName: 'B.Tech Electronics & Communication (ECE)', technical: true },
  { label: 'B.Tech Robotics & IoT', category: 'Engineering & Technology', fullName: 'B.Tech Robotics & Internet of Things', technical: true },
  { label: 'B.Tech Mechanical', category: 'Engineering & Technology', fullName: 'B.Tech Mechanical Engineering', technical: true },
  { label: 'B.Tech Electrical (EEE)', category: 'Engineering & Technology', fullName: 'B.Tech Electrical & Electronics (EEE)', technical: true },
  { label: 'M.Tech CSE', category: 'Engineering & Technology', fullName: 'M.Tech Computer Science & Engineering', technical: true },
  { label: 'M.Tech AI & ML', category: 'Engineering & Technology', fullName: 'M.Tech AI & Machine Learning', technical: true },

  // Pure & Applied Computing Sciences
  { label: 'B.Sc CS', category: 'Applied Sciences & Tech', fullName: 'B.Sc Computer Science', technical: true },
  { label: 'B.Sc IT', category: 'Applied Sciences & Tech', fullName: 'B.Sc Information Technology', technical: true },
  { label: 'B.Sc Data Science', category: 'Applied Sciences & Tech', fullName: 'B.Sc Data Science & AI', technical: true },
  { label: 'M.Sc Computer Science', category: 'Applied Sciences & Tech', fullName: 'M.Sc Computer Science', technical: true },

  // Business & Commerce
  { label: 'BBA', category: 'Business & Management', fullName: 'BBA (Bachelor of Business Administration)', technical: false },
  { label: 'BBA Business Analytics', category: 'Business & Management', fullName: 'BBA in Business Analytics', technical: true },
  { label: 'BCOM', category: 'Commerce & Finance', fullName: 'BCOM (Bachelor of Commerce)', technical: false },
  { label: 'BCOM FinTech', category: 'Commerce & Finance', fullName: 'BCOM in Financial Technology / FinTech', technical: true },
  { label: 'MBA Tech / IT', category: 'Business & Management', fullName: 'MBA in Information Technology / Tech Management', technical: true }
];

export const POPULAR_COURSE_SHORTCUTS = [
  'BCA',
  'BCOM',
  'BBA',
  'BCA AIML',
  'B.Tech',
  'B.Tech CSE',
  'B.Tech AI & Data Science',
  'B.Tech IT',
  'MCA'
];
