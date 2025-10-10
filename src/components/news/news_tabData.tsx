import { Calendar, User, Award, Volume2 } from 'lucide-react';
import type { JSX } from 'react';

const tabsData: { key: string; label: string; icon: JSX.Element }[] = [
  { key: 'events', label: 'School Events', icon: <Calendar /> },
  { key: 'staff', label: 'Staff Updates', icon: <User /> },
  { key: 'students', label: 'Students & Awards', icon: <Award /> },
  { key: 'announcements', label: 'Announcements', icon: <Volume2 /> },
];
export default tabsData;
