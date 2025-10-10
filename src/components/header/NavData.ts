export interface NavLink {
  label: string;
  children?: string[];
}

const navLinks: NavLink[] = [
  {
    label: 'About Us',
    children: ['Our Mission', 'Our Vision', 'Principal’s Message'],
  },
  {
    label: 'Academics',
    children: ['Subjects', 'Curriculum', 'Examinations'],
  },
  {
    label: 'Admissions',
    children: ['Apply Now', 'Requirements', 'FAQs'],
  },
  {
    label: 'Gallery',
    children: ['Photos', 'Videos'],
  },
  {
    label: 'Contact',
    children: ['Address', 'Map', 'Feedback'],
  },
];
export default navLinks;
