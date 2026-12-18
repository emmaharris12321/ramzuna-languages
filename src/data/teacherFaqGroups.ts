import { teacherStatus } from './programme-status';
import { classSchedule, classSchedulingNote, teacherQualificationNote } from './teacher-programme';

interface FaqItem {
  q: string;
  a: string[];
}

interface FaqGroup {
  num: string;
  theme: 'primary' | 'accent';
  title: string;
  description: string;
  items: FaqItem[];
}

export const teacherFaqGroups: FaqGroup[] = [
  {
    num: '01',
    theme: 'accent',
    title: 'Students & Learning',
    description: 'Who the students are, their goals, and the learning support provided.',
    items: [
      { q: 'Where are the students based and how old are they?', a: ['Our students are all Palestinians. While most are in Gaza, we also accept students from the West Bank and those who have been displaced due to the war. Our students are predominantly aged between 13 and 30.'] },
      { q: 'What are the students’ objectives?', a: ['Students’ objectives vary according to their circumstances and needs. These may include improving language skills, preparing for official examinations, or strengthening their remote career prospects. We match students with teachers according to experience, qualifications, and teaching preferences.'] },
      { q: 'Do you provide a curriculum and teaching resources?', a: ['Ramzunā Languages has developed its own curriculum for General English lessons, which is provided to teachers to guide their planning. For conversation sessions, volunteers have access to curated resources, discussion topics and activity ideas.'] },
      { q: 'Are volunteers expected to assess or grade students?', a: ['Teachers are expected to assess their students. We provide the student’s initial level and a specific assessment resource for teachers to use. Conversation partners are not expected to conduct assessments; their partners’ levels are provided in advance.'] },
      { q: 'How should I record and report my student’s progress?', a: ['Teachers receive a specific progress-recording resource, which they must complete by the end of the term.'] },
    ],
  },
  {
    num: '02',
    theme: 'primary',
    title: 'Application & Safeguarding',
    description: 'The recruitment process, required training, and safeguarding checks.',
    items: [
      { q: 'After I apply, what are the next steps?', a: [
        'The application takes about 5 minutes. After we review it, you will be invited to complete self-paced training in trauma-informed practice and education in emergencies.',
        'Once you have completed the training, you will start teaching when the term begins.',
        'If your student is a minor, you will also need to provide a valid, current background check before you begin teaching.',
      ] },
      { q: 'Why do I need trauma-informed and EIE training?', a: ['The training is a crucial part of the recruitment process. It explains potential triggers for students, offers strategies to minimise them, and provides guidance on teaching students from conflict-affected regions.'] },
      { q: 'Do you accept volunteers whose first language is not English?', a: ['Yes. We welcome volunteers whose first language is not English, provided that they have an advanced level of English.'] },
      { q: 'What level of English proficiency is required for volunteers?', a: ['Volunteers need an advanced level of English so that they can communicate clearly and support students effectively.'] },
      { q: 'Are volunteer teaching positions paid?', a: ['No. All teaching, conversation, creative writing, book and film club, and exam preparation roles are entirely voluntary and unpaid.'] },
      { q: 'I will not be able to complete the training by the deadline. What should I do?', a: ['Contact us as soon as possible, before the deadline. Because we receive a high volume of applications, failure to complete the training on time will usually mean that your application cannot progress.'] },
      { q: 'I missed the training deadline. What should I do?', a: ['Unfortunately, we cannot accept applications once the training deadline has passed. You are welcome to apply again for the next term when applications reopen.'] },
      { q: 'Are applications open all year round?', a: [
        'No. Applications open twice a year, one month before the beginning of each term. We announce reopening dates on our website and social media.',
        teacherStatus.open ? `Applications are currently open. [Start your 5-minute application](${teacherStatus.href}).` : `If applications are closed, you can [register to be notified when applications reopen](${teacherStatus.waitlist}) to express your interest. Teachers on the waiting list receive priority notification when applications reopen and may be contacted if a place becomes available earlier.`,
      ] },
      { q: 'Do I need a CELTA or TEFL qualification to volunteer?', a: [teacherQualificationNote, 'Prior teaching experience is required for exam preparation tutors.'] },
    ],
  },
  {
    num: '03',
    theme: 'accent',
    title: 'Lessons & Logistics',
    description: 'Lesson formats, scheduling, and the platforms used to teach.',
    items: [
      { q: 'Are lessons group-based or one-to-one?', a: ['Teaching arrangements depend on the programme. English follows regular, structured lessons; French and German may use different formats. Level-specific drop-in sessions include exam preparation, conversation sessions, creative writing classes, and book and film language clubs.'] },
      { q: 'What are the lesson times?', a: ['We do not set fixed lesson dates. Instead, teachers and students are matched according to their availability.'] },
      { q: 'When do sessions usually take place?', a: [classSchedule, classSchedulingNote] },
      { q: 'Which platforms are classes held on?', a: ['Live lessons usually take place on Google Meet, Zoom or Microsoft Teams. WhatsApp is used for day-to-day communication, as it is the most widely used messaging app in Palestine.'] },
      { q: 'Am I expected to plan my own lessons?', a: ['Yes. General English teachers plan their lessons around our curriculum, adapting activities to their students’ needs. Conversation partners can use the available resources to prepare purposeful topics and prompts.'] },
      { q: 'Are sessions affected by public holidays, Ramadan, or time-zone changes?', a: ['Time-zone changes do not alter the programme’s general expectations. For Ramadan and public holidays, agree any changes directly with your students. We do not impose a single schedule because arrangements depend on each group’s circumstances.'] },
    ],
  },
  {
    num: '04',
    theme: 'primary',
    title: 'Time & Commitment',
    description: 'Weekly volunteering and what happens after the initial term.',
    items: [
      { q: 'Can I volunteer for more than 2 hours a week?', a: ['Certainly. If you are available and can commit for three months, you may choose to volunteer for more than 2 hours each week.'] },
      { q: 'What happens after three months?', a: ['Three months is the minimum period for which we ask teachers to volunteer. However, we would be delighted if you chose to continue teaching your student beyond the initial term.'] },
      { q: 'Can I pause or end my volunteering commitment early?', a: ['Volunteers are expected to complete the minimum three-month commitment. This consistency is important for students’ stability. If exceptional circumstances make this impossible, contact us as soon as possible.'] },
      { q: 'Can volunteers receive a reference or certificate?', a: ['Certificates and awards are provided when volunteers reach the relevant milestones. A certificate depends on completing the required number of weeks and, for teachers, fulfilling the student-assessment requirements. References are considered individually rather than issued automatically.'] },
    ],
  },
  {
    num: '05',
    theme: 'accent',
    title: 'After Matching & Ongoing Support',
    description: 'Communication, scheduling difficulties, attendance, and support with your student.',
    items: [
      { q: 'I have just received my match email. What do I do next?', a: ['First, read the teacher handbook carefully, as it contains the information you need. Then contact your student or group to agree on a time for your first class.'] },
      { q: 'Who should I contact if I need support during my placement?', a: ['Begin by checking the teacher handbook, Google Classroom, and online resources. If you still cannot find the information you need, contact the Ramzunā Languages team for support.'] },
      { q: 'I do not check my email often. Do we have to communicate by email?', a: ['Not with your students. You can message them on WhatsApp or any other platform you both agree on, though WhatsApp is usually the easiest. Ramzunā Languages, however, contacts volunteers by email, so please check your inbox regularly.'] },
      { q: 'My student is not responding to my messages. What can I do?', a: ['Wait four days after your message. If you still have not received a response, contact us so that we can follow up.'] },
      { q: 'My student and I cannot find a suitable time for our sessions. What should we do?', a: ['Continue discussing possible times and look for a workable compromise. If you genuinely cannot find a suitable arrangement, email us for support.'] },
      { q: 'My student does not seem to enjoy speaking with me. Can you help?', a: ['This can be normal at the beginning. Trust and confidence take time to develop. Be patient, avoid putting the student under pressure, and use topics and activities connected to their interests. If the situation does not improve, contact us for advice.'] },
      { q: 'Can I be rematched with a different student?', a: ['Yes, once you have completed the minimum three-month commitment with your current student. If a serious difficulty arises before then, contact us to discuss the situation.'] },
      { q: 'Can I take on an additional student?', a: ['Yes. If you have enough availability to make an additional commitment, contact us and we will arrange another match where possible.'] },
      { q: 'Can I request a conversation partner based on criteria such as age or marital status?', a: ['No. We cannot guarantee matches based on personal criteria such as age or marital status. Matches are made primarily according to availability and programme needs.'] },
      { q: 'What happens if one of my students cannot continue participating in the programme?', a: ['Let us know and continue teaching the other students in the group. We will try to add another student, particularly when the withdrawal happens near the beginning of the term.'] },
      { q: 'I currently teach one student. Can we switch to a group format?', a: ['Yes. Contact us and we will discuss adding suitable students to create a group.'] },
      { q: 'My student’s proficiency differs from the level stated in my match information. What should I do?', a: ['Adapt your lesson content, instructions, and activities to the level you observe. Use the assessment resource where applicable, and focus on the student’s demonstrated needs rather than the original level label.'] },
    ],
  },
  {
    num: '06',
    theme: 'primary',
    title: 'Mini-Groups & Teaching Practice',
    description: 'Group size, communication, participation, mixed levels, feedback, and teaching resources.',
    items: [
      { q: 'How many students are typically in a mini-group?', a: ['Mini-groups typically contain three to four students.'] },
      { q: 'How will volunteers and mini-group members communicate outside sessions?', a: ['We recommend setting up a WhatsApp group chat that includes you and everyone in your mini-group. It keeps scheduling, reminders, materials and asynchronous activities together in one shared place.'] },
      { q: 'What should I do if one student is shy or hesitant to participate?', a: ['Never force a student to speak. Use a trauma-informed approach: acknowledge them, give them time, offer low-pressure ways to contribute, and invite rather than demand participation. For example, let them answer in the chat, choose between two options, or prepare before speaking.'] },
      { q: 'How can I encourage active student participation?', a: ['Use interactive activities such as debates, role plays, polls, games, collaborative tasks, and student-led questions. Ask open-ended questions, connect topics to students’ interests, and make sure each student has meaningful opportunities to contribute.'] },
      { q: 'How can I keep both students engaged and motivated during a session?', a: ['Vary the pace and activity type, give each student a clear role, and avoid allowing one person to dominate. Use pair exchanges, turn-taking, shared problem-solving, and brief individual tasks. Build activities around the students’ interests and celebrate progress.'] },
      { q: 'How should I manage different proficiency levels within a mini-group?', a: ['Keep the same overall topic but adjust the level of support and challenge. Give students differentiated tasks, ask questions of varying difficulty, provide sentence starters where needed, and offer extension activities to more advanced students.'] },
      { q: 'Where can I find more teaching tips and activity ideas?', a: ['You will receive access to Google Classroom and a curated list of teaching resources, activities, and useful websites.'] },
      { q: 'Do you provide session plans designed specifically for groups?', a: ['No. We provide our own curriculum for General English lessons and resources for conversation sessions, but volunteers are responsible for creating session plans that suit their group.'] },
      { q: 'How should I give feedback to students in a mini-group?', a: ['Give regular positive feedback and recognise each student’s progress. Do not correct every mistake, as this can discourage participation. Focus on errors that affect understanding, recur frequently, or relate directly to the lesson’s language focus. At the end of the session, briefly highlight what went well and one or two priorities for improvement.'] },
    ],
  },
  {
    num: '07',
    theme: 'accent',
    title: 'Safeguarding & Privacy',
    description: 'Reporting concerns and protecting students’ personal information.',
    items: [
      { q: 'What should I do if a student shares something that raises a safeguarding concern?', a: ['Report the concern as soon as possible by emailing [safeguarding@ramzunalanguages.org](mailto:safeguarding@ramzunalanguages.org). Do not investigate the situation yourself or promise complete secrecy; record what was shared accurately and follow the safeguarding guidance in the teacher handbook.'] },
      { q: 'What information about students must remain confidential?', a: ['All personal information about students must remain confidential, especially their names, phone numbers, contact details, circumstances, and anything they share privately. Do not publish or forward this information outside the authorised programme channels.'] },
    ],
  },
  {
    num: '08',
    theme: 'primary',
    title: 'Attendance & Session Disruptions',
    description: 'Cancellations, non-attendance, technical problems, and continuity through asynchronous learning.',
    items: [
      { q: 'Why are volunteers required to complete attendance forms?', a: ['Attendance forms help us confirm that sessions are taking place and identify where support may be needed. They also provide programme data that allows us to evaluate performance, report our impact, and support grant applications.'] },
      { q: 'What should I do if I need to cancel or reschedule a session?', a: ['Give your students at least 24 hours’ notice whenever possible. Agree on a new time and arrange a make-up session for every cancelled lesson.'] },
      { q: 'My student keeps cancelling or missing our sessions. What should I do?', a: ['Speak with the student first to understand what is happening and try to resolve the situation together. If the problem continues, email us. We will follow up and, where necessary, arrange another match.'] },
      { q: 'No students have joined after 15 minutes. How long should I wait?', a: ['You do not need to wait longer than 15 minutes. If the absence was due to technical issues, you can either reschedule or send the planned material asynchronously.', 'If absences are due to the student’s unavailability or last-minute cancellations, speak with them first to understand what is happening and try to resolve it together. If it keeps happening, email us and we will follow up and, where necessary, arrange another match.'] },
      { q: 'What should I do if one student in my mini-group cannot join a scheduled session?', a: ['Record the absence in the attendance form and continue with the available students. Reschedule only if everyone in the group prefers to do so and can agree on another suitable time.'] },
      { q: 'What should I do if technical difficulties prevent a live lesson?', a: ['When technical difficulties prevent a live lesson, continue learning asynchronously. Send structured lesson activities consistently, or maintain a planned asynchronous conversation through an agreed messaging platform. Keep the work purposeful and connected to the student’s learning objectives.'] },
    ],
  },
];

