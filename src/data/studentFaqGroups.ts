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

export const studentFaqGroups: FaqGroup[] = [
  {
    num: '01',
    theme: 'accent',
    title: 'Joining & Eligibility',
    description: 'Who can apply, what it costs, and what level you need to start.',
    items: [
      { q: 'Who can apply to study with Ramzunā Languages?', a: ['Our programme is for Palestinian students based in Gaza, the West Bank, or displaced elsewhere because of the war. Students are primarily aged 13–25, though every application is considered individually.'] },
      { q: 'Is there any cost to join?', a: ['No. Every lesson is completely free, always. There is no cost to you at any stage, for as long as you keep learning with us.'] },
      { q: 'What languages can I learn?', a: ['You can learn English, French or German. Teaching arrangements depend on the language and level.'] },
      { q: 'What level do I need to start?', a: ['Any level. Whether you are a complete beginner or already advanced, we assess your level during the application process and match you accurately before lessons begin.'] },
      { q: 'Do I need a parent’s or guardian’s permission to apply?', a: ['No, you can apply on your own — a parent or guardian’s permission is not required. Our safeguarding policy still applies to every student, whatever your age.'] },
    ],
  },
  {
    num: '02',
    theme: 'primary',
    title: 'Applying & Getting Matched',
    description: 'How the application works, and how we pair you with an educator.',
    items: [
      { q: 'What lesson formats are available?', a: ['English follows regular, structured lessons. French and German teaching arrangements may vary. Level-specific drop-in sessions include exam preparation, conversation sessions, creative writing classes, and book and film language clubs.'] },
      { q: 'How do I apply, and how long does it take to get matched?', a: ['Applying only takes a few minutes: tell us your language, level, and availability. Applications open twice a year, about a month before each term begins, and matching happens once applications close for that term.'] },
      { q: 'What happens if enrolment is currently closed?', a: ['Student enrolment is currently closed, and we are not accepting new applications at present. We announce future enrolment openings on our website and social media. In the meantime, you can explore our [free learning resources](/resources), including recommended YouTube channels and language-learning materials.'] },
      { q: 'How do you match me with a teacher?', a: ['We match you with a volunteer educator based on your language, level, and availability, so lessons fit your goals and schedule.'] },
      { q: 'Where are the volunteer educators from?', a: ['Our volunteer educators come from more than 15 countries, and all are trained to support students learning under difficult circumstances.'] },
      { q: 'Can I ask for a same-gender volunteer?', a: ['Yes. If you would feel more comfortable with a same-gender educator, let us know in your application and we will take this into account when matching you.'] },
      { q: 'Are the volunteers who teach students background-checked?', a: ['Yes. Volunteers who teach students who are minors are required to provide a valid, current background check before they begin teaching, alongside safeguarding training and a signed volunteer agreement.'] },
    ],
  },
  {
    num: '03',
    theme: 'accent',
    title: 'Lessons & Groups',
    description: 'How long the programme runs, group sizes, scheduling, and staying in touch.',
    items: [
      { q: 'How long does the programme last? Can I stay for more than one term?', a: ['Each term lasts a minimum of three months. You are welcome to keep learning with us beyond your first term, for as long as it is helpful to you.'] },
      { q: 'Is it possible to have more than 2 hours of lessons a week?', a: ['No. Sessions are set at 60 or 90 minutes a week to keep the programme sustainable for our volunteer educators, so we are not able to offer additional weekly lesson time.'] },
      { q: 'How many students are typically in a small group?', a: ['Small groups usually have three or four other students learning alongside you, at a similar level.'] },
      { q: 'Can I request to be in a mini-group with a family member?', a: ['Yes. If you would like to learn alongside a sibling or other family member, mention this in your application or contact us, and we will try to place you together where possible.'] },
      { q: 'How are mini-groups structured? Are they really effective?', a: ['Mini-groups keep the same overall topic for everyone but let your teacher adjust the level of support and challenge for each student, using activities like debates, role-plays, and collaborative tasks to keep everyone engaged. It is a format that works well: it builds peer support and conversation practice while keeping lessons personalised to your level.'] },
      { q: 'I want more practice — can I have a second volunteer?', a: ['No. Each student or mini-group is matched with one volunteer educator at a time, so your teacher can build a consistent picture of your progress and needs.'] },
      { q: 'When do lessons usually take place?', a: ['There are no fixed lesson times. Teachers and students are matched by availability, and sessions usually happen in the morning, in the afternoon, or at weekends — we generally avoid evenings or nights, which can be difficult for students in Gaza.'] },
      { q: 'How will my teacher and I communicate?', a: ['Live lessons are typically held over Google Meet, Zoom, or Microsoft Teams, and WhatsApp is used for day-to-day communication, since it is the most widely used messaging tool in Palestine.'] },
    ],
  },
  {
    num: '04',
    theme: 'primary',
    title: 'Progress, Materials & Certificates',
    description: 'Tracking your learning, exam preparation, and what you receive along the way.',
    items: [
      { q: 'How is my progress tracked over the term?', a: ['Your teacher records your progress using a dedicated tracking resource throughout the term, so both you and your teacher can see how your learning is developing.'] },
      { q: 'What does my portfolio consist of?', a: ['Your portfolio is completed at the end of the term: a short written essay and a recorded audio piece, which we use to check your level.'] },
      { q: 'What happens if I do not complete my portfolio or assessments?', a: ['Completing your portfolio and assessments is what allows us to confirm your progress. If it is not completed, we will not be able to issue a certificate or confirm a new level for you at the end of the term.'] },
      { q: 'Can I receive a certificate?', a: ['Yes. Certificates are provided to students who complete their term’s requirements, including their portfolio and assessments.'] },
      { q: 'Can I get help preparing for an exam?', a: ['Yes. If you are preparing for an official exam such as IELTS, TOEFL, DELF, DALF, or a Goethe-Institut exam, you can join drop-in sessions for focused coaching and practice tests. Exam preparation is for upper-intermediate and advanced learners (B2–C1).'] },
      { q: 'Will I get a textbook or study materials?', a: ['Yes. Every student receives a textbook and a curated collection of learning resources, matched to your level and goals.'] },
      { q: 'If I make progress, can I keep the same teacher for my next term?', a: ['Yes — if your teacher is also continuing to volunteer with us, you can usually continue learning together into the next term.'] },
    ],
  },
  {
    num: '05',
    theme: 'accent',
    title: 'Changes & Rematching',
    description: 'What to do if something changes, and how rematching works.',
    items: [
      { q: 'What are the valid reasons for requesting a rematch?', a: ['We consider a rematch when there is a genuine, ongoing difficulty — for example, a serious scheduling conflict, an unresponsive teacher, or a mismatch in teaching style that has not improved despite raising it with us. We cannot guarantee a rematch based on personal preferences unrelated to your learning.'] },
      { q: 'What happens if a student in my mini-group cannot continue?', a: ['Let us know, and you will continue lessons with the rest of your group. We will try to add another student to the group where possible, especially if this happens near the start of the term.'] },
      { q: 'My teacher keeps cancelling our lesson or not answering my messages. What should I do?', a: ['First, try reaching out again directly. If you still do not hear back, or this keeps happening, contact us and we will follow up with your teacher and arrange another match if needed.'] },
      { q: 'What happens if technical issues prevent a lesson from happening?', a: ['Your teacher will continue your learning asynchronously — sending structured lesson activities or planned questions through your usual messaging platform — so a technical problem does not disrupt your progress.'] },
      { q: 'What are my expectations as a student in the programme?', a: ['We ask you to attend your sessions consistently, let your teacher (or us) know as early as possible if you need to reschedule, and complete the assessments and portfolio work used to track your progress. Being an active, engaged partner in your own lessons helps your teacher help you.'] },
      { q: 'What happens if I have to leave the programme after three months — can I ever rejoin?', a: ['Three months is the minimum term length, and if you need to stop after that, that is completely fine. You are welcome to apply again in a future term when applications reopen.'] },
    ],
  },
  {
    num: '06',
    theme: 'primary',
    title: 'Safety & Support',
    description: 'What to do if something does not feel right.',
    items: [
      { q: 'What should I do if my teacher makes me feel uncomfortable?', a: ['Tell us right away by emailing [safeguarding@ramzunalanguages.org](mailto:safeguarding@ramzunalanguages.org). You will be taken seriously, your concern will be handled confidentially by our safeguarding lead, and you will never be in trouble for speaking up.'] },
    ],
  },
];

