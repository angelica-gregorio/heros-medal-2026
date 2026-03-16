export const eventData = {
  title: "THE HERO'S MEDAL HACKATHON",
  subtitle: "Earn Your Place on the Leaderboard",
  org: "ACCESS DLSU · De La Salle University Manila",
  registrationLink: "https://bit.ly/HerosMedalRegistration",
  ideathonLink: "https://bit.ly/HerosMedalIdeathon",
  registrationDeadline: "March 9, 2026 · 11:59 PM",
  finalDate: "March 14, 2026",
  submissionDeadline: "March 13, 2026 · 11:59 PM",
  fee: "PHP 250 per team",
  theme: "SDG 9 — Industry, Innovation, and Infrastructure",
};

export const whyJoin = [
  {
    id: 1,
    label: "Build Under Pressure",
    desc: "Experience how real engineers work with deadlines and hard constraints.",
    icon: "bolt",
  },
  {
    id: 2,
    label: "Sharpen Skills",
    desc: "Improve rapid prototyping, debugging, and technical pitching.",
    icon: "wrench",
  },
  {
    id: 3,
    label: "Compete & Stand Out",
    desc: "Gain competitive experience and recognition that strengthens your portfolio.",
    icon: "trophy",
  },
  {
    id: 4,
    label: "Collaborate",
    desc: "Work with driven peers from different schools ready to build and compete.",
    icon: "people",
  },
  {
    id: 5,
    label: "Real-World Prep",
    desc: "Hands-on experience that translates directly to internships, thesis, and future hackathons.",
    icon: "world",
  },
];

export const techTags = [
  { label: "Python",      type: "gold" },
  { label: "Java",        type: "gold" },
  { label: "C / C++",     type: "gold" },
  { label: "JavaScript",  type: "gold" },
  { label: "C#",          type: "gold" },
  { label: "PHP",         type: "gold" },
  { label: "React",       type: "gold" },
  { label: "Angular",     type: "gold" },
  { label: "Vue",         type: "gold" },
  { label: "Node.js",     type: "gold" },
  { label: "Django",      type: "gold" },
  { label: "Flask",       type: "gold" },
  { label: "Spring Boot", type: "gold" },
  { label: "TensorFlow",  type: "gold" },
  { label: "PyTorch",     type: "gold" },
  { label: "Arduino",     type: "gold" },
  { label: "Raspberry Pi",type: "gold" },
  { label: "ESP32",       type: "gold" },
  { label: "Firebase",    type: "gold" },
  { label: "AWS",         type: "gold" },
  { label: "Google Cloud",type: "gold" },
  { label: "Azure",       type: "gold" },
  { label: "REST APIs",   type: "gold" },
  { label: "Figma",       type: "red"  },
  { label: "Adobe XD",    type: "red"  },
  { label: "Tinkercad",   type: "red"  },
  { label: "Fusion 360",  type: "red"  },
  { label: "Canva",       type: "red"  },
];

export const timeline = [
  {
    id: 1,
    date: "March 9, 2026 · 11:59 PM",
    event: "Registration & Proposal Deadline",
    detail: "Submit your team of 4 plus your project proposal (PDF) via the online registration form.",
    status: "done",
  },
  {
    id: 2,
    date: "Day 1 — Webinar",
    event: "Ideathon Session",
    detail: "Frame and refine your ideas. At least one team member must attend. Consultation provided.",
    status: "done",
  },
  {
    id: 3,
    date: "Post-Screening",
    event: "Top 10 Teams Notified",
    detail: "Finalists selected via proposal screening. Notified via email. PHP 250 fee for qualifying teams.",
    status: "active",
  },
  {
    id: 4,
    date: "March 13, 2026 · 11:59 PM",
    event: "Final Submission Deadline",
    detail: "All materials submitted by Team Leader. Late submissions not accepted. No updates after submission.",
    status: "upcoming",
  },
  {
    id: 5,
    date: "March 14, 2026",
    event: "Finals & Demo Day",
    detail: "Present your pitch deck and live prototype. 5-min presentation, 3-min Q&A. Prizes awarded.",
    status: "upcoming",
  },
];

export const criteria = [
  {
    id: 1,
    pct: 30,
    name: "Innovation & Creativity",
    desc: "How different is this from existing products? Does the project introduce original ideas or applications of technology? How effectively were innovative aspects implemented?",
  },
  {
    id: 2,
    pct: 30,
    name: "Execution",
    desc: "Is the design clear, intuitive, and user-friendly? Does the prototype clearly show how the solution works? Did the team demonstrate strong technical or design skills?",
  },
  {
    id: 3,
    pct: 20,
    name: "Relevance & Feasibility",
    desc: "Is the problem clearly defined and supported by research? Is it important and relevant? Is the solution realistic and possible to implement?",
  },
  {
    id: 4,
    pct: 10,
    name: "Theme Relevance",
    desc: "Does the project clearly align with SDG 9? Is the theme meaningfully integrated into the solution?",
  },
  {
    id: 5,
    pct: 10,
    name: "Impact",
    desc: "Who will benefit from this project? How does it solve a real problem? Is the impact clear and meaningful?",
  },
];

export const prizes = [
  { id: 1, place: "Champion",      amount: "PHP 10,000", rank: 1, color: "#ffd700" },
  { id: 2, place: "1st Runner Up", amount: "PHP 8,000",  rank: 2, color: "#c0c0c0" },
  { id: 3, place: "2nd Runner Up", amount: "PHP 5,000",  rank: 3, color: "#cd7f32" },
];

export const rules = [
  {
    id: 1,
    title: "Eligibility",
    items: [
      { text: "Open to all undergraduate students",          allowed: true },
      { text: "Teams must be officially registered",         allowed: true },
      { text: "Exactly 4 members per team",                  allowed: true },
      { text: "Mixed-university teams are allowed",          allowed: true },
      { text: "Only one team per participant",               allowed: true },
      { text: "ACCESS DLSU officers may not join",           allowed: false },
    ],
  },
  {
    id: 2,
    title: "Skill Requirements",
    items: [
      { text: "No coding skills required",                   allowed: true },
      { text: "All academic backgrounds welcome",            allowed: true },
      { text: "Design, research, presentation skills valued",allowed: true },
      { text: "Technical and non-technical teams allowed",   allowed: true },
    ],
  },
  {
    id: 3,
    title: "Pre-Existing Work",
    items: [
      { text: "Pre-existing projects are not allowed",       allowed: false },
      { text: "All ideation and design must be new",         allowed: true },
      { text: "Minor reusable assets (snippets) permitted",  allowed: true },
      { text: "Reusing a completed project = disqualification", allowed: false },
    ],
  },
  {
    id: 4,
    title: "Use of AI Tools",
    items: [
      { text: "AI tools are permitted",                      allowed: true },
      { text: "AI usage must be fully disclosed in pitch",   allowed: true },
      { text: "AI must assist, not replace, team understanding", allowed: true },
      { text: "Failure to disclose = disqualification",      allowed: false },
    ],
  },
  {
    id: 5,
    title: "Event Conduct",
    items: [
      { text: "Comply with all venue and safety requirements", allowed: true },
      { text: "Follow instructions from organizers",          allowed: true },
      { text: "All submitted work must be original",          allowed: true },
      { text: "Plagiarism in any form is prohibited",         allowed: false },
    ],
  },
  {
    id: 6,
    title: "Submission Rules",
    items: [
      { text: "Only Team Leader may submit deliverables",    allowed: true },
      { text: "GitHub repositories must be public",          allowed: true },
      { text: "Late submissions will not be accepted",       allowed: false },
      { text: "No changes allowed after submission",         allowed: false },
    ],
  },
];

export const contacts = [
  {
    id: 1,
    role: "President",
    name: "Angelica G. Gregorio",
    email: "angelica_g_gregorio@dlsu.edu.ph",
    phone: "0991 658 7472",
  },
  {
    id: 2,
    role: "EVP for Externals",
    name: "Ron John Galvez",
    email: "ron_galvez@dlsu.edu.ph",
    phone: "0976 007 5841",
  },
  {
    id: 3,
    role: "Project Head",
    name: "Johanna Claudia Alquitran",
    email: "johanna_alquitran@dlsu.edu.ph",
    phone: "0956 275 3503",
  },
];

export const regSteps = [
  {
    num: "01.",
    text: "Form a team of exactly 4 members. Members can come from different universities or colleges.",
    highlight: "4 members",
  },
  {
    num: "02.",
    text: "Prepare a project proposal in PDF: Project Title, Team Members, School, Problem Statement, Proposed Solution, Methodology, Expected Output, and Tools/Technologies.",
    highlight: "project proposal in PDF",
  },
  {
    num: "03.",
    text: "Submit via the online registration form before the deadline.",
    highlight: "online registration form",
    link: "https://bit.ly/HerosMedalRegistration",
    linkText: "bit.ly/HerosMedalRegistration",
  },
  {
    num: "04.",
    text: "Have at least one team member attend the Ideathon webinar (Day 1).",
    highlight: "attend the Ideathon webinar",
    link: "https://bit.ly/HerosMedalIdeathon",
    linkText: "bit.ly/HerosMedalIdeathon",
  },
  {
    num: "05.",
    text: "Top 10 teams are notified via email. Finals are held on March 14, 2026.",
    highlight: "Top 10 teams",
  },
];
