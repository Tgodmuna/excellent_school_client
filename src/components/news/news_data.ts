export interface NewsItem {
  id: number;
  category: string;
  title: string;
  description: string;
  date: string;
  image: string;
}
export const newsData: NewsItem[] = [
  {
    id: 1,
    category: 'events',
    title: 'Inter-house Sports 2025',
    description:
      'Our annual inter-house sports competition was a huge success with vibrant participation and team spirit!',
    date: 'March 15, 2025',
    image: '/assets/images/news/sports.jpg',
  },
  {
    id: 2,
    category: 'students',
    title: 'Students Excel in WAEC Exams',
    description:
      'Our SS3 students achieved outstanding results in the 2025 WAEC examinations, setting a new school record.',
    date: 'August 5, 2025',
    image: '/assets/images/news/waec.jpg',
  },
  {
    id: 3,
    category: 'staff',
    title: 'Welcome New Teachers',
    description:
      'We are pleased to welcome three new staff members joining our Science and ICT departments this term.',
    date: 'September 1, 2025',
    image: '/assets/images/news/staff.jpg',
  },
  {
    id: 4,
    category: 'announcements',
    title: 'Admissions Now Open!',
    description:
      'Admission for 2025/2026 academic session is ongoing. Apply now to join Excellent School.',
    date: 'October 1, 2025',
    image: '/assets/images/news/admission.jpg',
  },
];
