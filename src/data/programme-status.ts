import settings from './programme-settings.json';

// An open status must have a real destination. Never publish an empty application link.
for (const audience of [settings.students, settings.teachers]) {
  if (audience.open && !/^https:\/\/[^\s/]+(?:\/|$)/i.test(audience.applicationUrl)) {
    throw new Error('An open application in programme-settings.json requires a valid HTTPS applicationUrl.');
  }
}
const term = settings.applicationTerm.trim();
const termTitle = term.charAt(0).toUpperCase() + term.slice(1);
const forTerm = term ? ` for the ${term} term` : '';
const shortTerm = term ? ` for ${term}` : '';
const studentOpen = settings.students.open;
const teacherOpen = settings.teachers.open;
export const studentStatus = {
  open: studentOpen,
  label: studentOpen ? `Enrolment open${shortTerm}` : `Enrolment closed${shortTerm}`,
  title: `Student applications are currently ${studentOpen ? 'open' : 'closed'}${forTerm}`,
  summary: studentOpen ? 'Student applications are now open.' : 'Student applications are now closed.',
  information: 'All applications will be posted on this page, LinkedIn and Instagram. Our programme runs over three terms: Spring, Summer and Autumn. Specific dates for these terms are on our homepage. Free learning resources remain available to everyone.',
  href: studentOpen ? settings.students.applicationUrl : '/resources',
  cta: studentOpen ? 'Apply to study' : 'Explore free resources',
  faq: studentOpen ? 'Student enrolment is currently open. You can apply on our [Study with Us](/study-with-us) page. Free learning resources remain available to everyone.' : 'Student enrolment is currently closed, and we are not accepting new applications at present. We announce future enrolment openings on our website and social media. In the meantime, you can explore our [free learning resources](/resources), including recommended YouTube channels and language-learning materials.',
};
export const teacherStatus = {
  open: teacherOpen,
  label: `Applications ${teacherOpen ? 'open' : 'closed'}${shortTerm}`,
  title: `Applications are currently ${teacherOpen ? 'open' : 'closed'}${forTerm}`,
  notice: teacherOpen ? 'We are accepting new volunteer teacher applications. Apply using the link below.' : 'We are not reviewing new volunteer teacher applications right now. Join the waiting list and we will let you know the moment they reopen.',
  cardNote: teacherOpen ? 'Applications are open — explore the role and apply.' : `${termTitle ? `${termTitle} applications` : 'Applications'} are closed — explore the role for when they reopen.`,
  involvementNote: teacherOpen ? 'Applications are open — read about the role and apply.' : `Applications are closed${forTerm} — read about the role for when they reopen.`,
  href: teacherOpen ? settings.teachers.applicationUrl : settings.teachers.waitingListUrl,
  waitlist: settings.teachers.waitingListUrl,
  cta: teacherOpen ? 'Apply to teach' : 'Join the waiting list',
};
const bothClosed = !studentOpen && !teacherOpen;
const bothOpen = studentOpen && teacherOpen;
const statusText = `Student enrolment and volunteer teacher applications are currently ${bothOpen ? 'open' : 'closed'}${forTerm}.`;
const separateStatus = `Student enrolment is currently ${studentOpen ? 'open' : 'closed'} and volunteer teacher applications are currently ${teacherOpen ? 'open' : 'closed'}${forTerm}.`;
export const combinedStatus = {
  label: bothClosed ? `Closed${shortTerm}` : bothOpen ? `Open${shortTerm}` : 'Application updates',
  summary: bothClosed || bothOpen ? statusText : separateStatus,
  homeTitle: bothClosed ? `Student and Teacher Applications Are Currently Closed${termTitle ? ` for the ${termTitle} Term` : ''}` : bothOpen ? 'Student and Teacher Applications Are Open' : 'Student and Volunteer Teacher Applications',
  involvedTitle: bothClosed ? `Enrolment and Volunteer Teacher Applications Are Currently Closed${termTitle ? ` for the ${termTitle} Term` : ''}` : bothOpen ? 'Enrolment and Volunteer Teacher Applications Are Open' : 'Enrolment and Volunteer Teacher Application Updates',
  homeText: bothClosed ? `${statusText} Please check our website for future enrolment updates. In the meantime, explore our programmes and free learning resources.` : `${bothOpen ? statusText : separateStatus} Visit Study with Us or Teach with Us for details. Free learning resources remain available.`,
  involvedText: bothClosed ? 'Student enrolment and volunteer teacher applications are currently closed. Explore our programmes to learn more, or support our work while applications are paused.' : `${bothOpen ? statusText : separateStatus} Visit Study with Us or Teach with Us for details.`,
};

// Current application links; consumers may retain their normal navigation when closed.
export const openApplicationActions = [
  ...(studentOpen ? [{ href: studentStatus.href, label: studentStatus.cta, external: true }] : []),
  ...(teacherOpen ? [{ href: teacherStatus.href, label: teacherStatus.cta, external: true }] : []),
];
