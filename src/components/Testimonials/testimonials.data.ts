export interface TestimonialProps {
  id: number;
  name: string;
  role: string;
  message: string;
  image: string;
}

export const testimonialsData: TestimonialProps[] = [
  {
    id: 1,
    name: 'Chidera Nwosu',
    role: 'SS3 Graduate, Class of 2024',
    message:
      'Excellent Institute has completely shaped who I am today. The teachers are amazing, and the environment encourages learning and creativity.',
    image: '/assets/images/testimonials/student1.jpg',
  },
  {
    id: 2,
    name: 'Mr. Okafor Daniel',
    role: 'Parent',
    message:
      'As a parent, I’m proud of the growth and moral values my son has developed here. Truly a school of excellence!',
    image: '/assets/images/testimonials/parent1.jpg',
  },
  {
    id: 3,
    name: 'ThankGod Munachimso Agu',
    role: 'Teacher, ICT Department',
    message:
      'Working at Excellent Institute has been fulfilling. The management values innovation and teamwork, which reflects in our students’ success.',
    image: '/assets/images/testimonials/teacher1.jpg',
  },
];
