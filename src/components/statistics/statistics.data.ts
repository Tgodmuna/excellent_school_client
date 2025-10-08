import type { StatisticsProps } from './Statistics';
import {
  GraduationCap,
  Users,
  LineChart,
  School,
  UserIcon,
} from 'lucide-react';
export const secondarySchoolStatistics: StatisticsProps[] = [
  {
    id: 1,
    title: 'Total Students',
    value: 1200,
    icon: Users,
    description: 'Number of enrolled students',
  },
  {
    id: 2,
    title: 'Graduation Rate',
    value: '92%',
    icon: GraduationCap,
    description: 'Percentage of students graduating yearly',
  },
  {
    id: 3,
    title: 'Average Exam Score',
    value: 75,
    icon: LineChart,
    description: 'Mean score across all subjects',
  },
  {
    id: 3,
    title: 'Certified Teachers',
    value: 85,
    icon: School,
    description: 'Total certified teaching staff',
  },
  {
    id: 4,
    title: 'Clubs & Societies',
    value: 18,
    icon: UserIcon,
    description: 'Active student clubs and societies',
  },
];
