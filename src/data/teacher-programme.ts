// Shared volunteer recruitment and scheduling information.
export const teacherJoiningTeaser = 'Apply in 5 minutes, train at your own pace and start teaching when the term begins.';

export const teacherJoiningSteps = [
  { number: '01', title: 'Quick application (5 minutes)', description: 'Tell us about your teaching experience, the language you can offer and your availability.' },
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
