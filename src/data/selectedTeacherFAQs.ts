import { teacherFaqGroups } from './teacherFaqGroups';

const [learning, application, logistics, commitment, matching, groups, safeguarding, attendance] = teacherFaqGroups.map(group => group.items);
export const teacherFAQs = [
  { q: 'Do you provide the curriculum and teaching materials?', a: ['Ramzunā Languages has developed its own English programme curriculum.', ...learning[2].a, ...logistics[4].a] },
  { ...application[4], q: 'Are volunteer positions paid?' },
  { q: 'When do sessions take place, and how are scheduling difficulties resolved?', a: [...logistics[2].a, ...matching[4].a] },
  { q: 'Which platforms do we use for lessons and communication?', a: [...logistics[3].a, ...matching[2].a, ...groups[1].a] },
  commitment[1],
  { ...commitment[3], q: 'Can I receive a certificate?' },
  { ...matching[0], q: 'What are the next steps after receiving my matching email?' },
  { ...safeguarding[0], q: 'How do I report a safeguarding concern?' },
  { ...attendance[1], q: 'How can I cancel or reschedule a session?' },
  { q: 'How do I handle student no-shows and repeated cancellations?', a: [...attendance[3].a, ...attendance[2].a] },
];
