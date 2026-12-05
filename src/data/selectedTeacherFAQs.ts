import { teacherFaqGroups } from './teacherFaqGroups';

const [learning, application, logistics, commitment, matching, groups, safeguarding, attendance] = teacherFaqGroups.map(group => group.items);
export const teacherFAQs = [
  { q: 'Do you provide the curriculum?', a: ['Ramzunā Languages has developed its own English programme curriculum.', ...learning[2].a, ...logistics[4].a] },
  { ...application[4], q: 'Are volunteer positions paid?' },
  { ...logistics[2], q: 'When do sessions take place?' },
  { ...logistics[3], q: 'Which platforms are sessions held on?' },
  commitment[1],
  { ...commitment[3], q: 'Can I receive a certificate?' },
  { ...matching[0], q: 'What should I do after receiving my matching email?' },
  { ...matching[4], q: 'My student and I cannot find a suitable time. What should we do?' },
  { q: 'How do we communicate?', a: [...matching[2].a, ...groups[1].a] },
  safeguarding[0],
  attendance[1],
  { ...attendance[3], q: 'Nobody has joined after 15 minutes. What should I do?' },
  attendance[2],
];
