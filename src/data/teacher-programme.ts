// Shared volunteer recruitment and scheduling information.
export const teacherJoiningTeaser = '5-minute application, self-paced training and teaching resources provided.';
export const volunteerHeadline = 'Your skills. Their opportunities.';
export const volunteerRoleCta = 'Find your volunteering role';
export const volunteerInvitation = 'Share your strengths with Palestinian students: teach English, French or German, lead conversations, facilitate creative writing, host book and film clubs, or help with exam preparation.';
export const teacherQualificationNote = 'For English teaching, qualifications such as CELTA or TEFL are preferred, not mandatory. Relevant teaching or tutoring experience is valued; our own General English curriculum is provided to guide your lessons.';
export const volunteerRoles = [
  { title: 'Language teachers', description: 'Deliver structured English, French or German lessons. For General English, our own curriculum gives you clear learning objectives and guidance, so you do not have to build a course from scratch. CELTA or TEFL qualifications are preferred, not required.' },
  { title: 'Conversation facilitators', description: 'Encourage students to speak with confidence through guided discussions, debates and interactive activities. Resources, discussion prompts and activity ideas are available.' },
  { title: 'Creative writing facilitators', description: 'Help students express themselves through poetry, personal essays, storytelling and other creative writing activities, with constructive feedback.' },
  { title: 'Book and film club facilitators', description: 'Lead discussions about books or films and help students build reading or listening comprehension, vocabulary and confidence.' },
  { title: 'Exam preparation tutors', description: 'Help learners prepare for language exams through practice tasks, exam strategies and focused feedback.', requirement: 'Prior teaching experience is required for exam preparation.' },
];

export const teacherJoiningSteps = [
  { number: '01', title: 'Quick application (5 minutes)', description: 'Tell us about your skills, preferred volunteering role, the language you can offer and your availability.' },
  { number: '02', title: 'Self-paced training', description: 'Complete our compulsory training in trauma-informed practice and education in emergencies at your own pace.' },
  { number: '03', title: 'Start teaching', description: 'Begin teaching when the term starts, with ongoing coordinator support.' },
];

export const classSchedule = 'Most classes run between 11:00 and 18:00 Palestine time to fit around school, university and connectivity windows. Weekend classes are also available for students and volunteers who work full-time.';
export const classSchedulingNote = 'Teachers and students agree on exact lesson times according to their availability.';

// GMT, CET and EST are fixed standard-time offsets. Palestine observes UTC+2
// in standard time and UTC+3 in daylight-saving time.
export const classTimeEquivalents = [
  { label: 'Palestine standard time (UTC+2)', times: '09:00–16:00 GMT · 10:00–17:00 CET · 04:00–11:00 EST' },
  { label: 'Palestine daylight-saving time (UTC+3)', times: '08:00–15:00 GMT · 09:00–16:00 CET · 03:00–10:00 EST' },
];
export const classTimeZoneNote = 'GMT, CET and EST are fixed offsets; local clock times may differ during daylight saving.';
