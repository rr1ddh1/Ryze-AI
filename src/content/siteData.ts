export const SITE = {
  businessName: 'Ryze',
  founderName: 'Rriddhi',
  whoWeHelp: 'Schools and Preschools',
  businessKind: 'school',
  bookingUrl: 'https://cal.com/rriddhi-n/20-minute-intro-call',
  ctaLabel: 'Book a free audit call',
  topBarCtaLabel: 'Free audit call',
  founderCtaLabel: 'Book a free call with Rriddhi',
  heroCaption: 'Free 1:1 call. You leave with a plan to grow your school with AI.',
};

export interface ChatMessage {
  id: string;
  sender: 'parent' | 'school';
  text: string;
  time: string;
}

export interface ChatScenario {
  id: string;
  tabLabel: string;
  headerName: string;
  headerStatus: string;
  messages: ChatMessage[];
}

export const CHAT_SCENARIOS: ChatScenario[] = [
  {
    id: 'fees',
    tabLabel: 'Fee replies',
    headerName: 'Your School Desk',
    headerStatus: 'On WhatsApp',
    messages: [
      {
        id: 'f1',
        sender: 'parent',
        text: 'Hello, can you share the fee structure for primary classes?',
        time: '10:42 pm',
      },
      {
        id: 'f2',
        sender: 'school',
        text: 'Hello! Thank you for messaging our school. Here is your current fee guide, covering tuition and term dates for each primary grade.',
        time: '10:42 pm',
      },
      {
        id: 'f3',
        sender: 'parent',
        text: 'That helps a lot. Can we book a campus visit this week?',
        time: '10:43 pm',
      },
      {
        id: 'f4',
        sender: 'school',
        text: 'Of course. Share your preferred morning slot and our admissions team will confirm your visit.',
        time: '10:43 pm',
      },
    ],
  },
  {
    id: 'age',
    tabLabel: 'Age limits',
    headerName: 'Your School Desk',
    headerStatus: 'On WhatsApp',
    messages: [
      {
        id: 'a1',
        sender: 'parent',
        text: 'Hi, my daughter was born in April. Which grade is she eligible for?',
        time: '9:18 pm',
      },
      {
        id: 'a2',
        sender: 'school',
        text: 'Welcome! Based on our age rules, children move into each grade by their birth month. Here is the grade chart so you can check her exact class.',
        time: '9:18 pm',
      },
      {
        id: 'a3',
        sender: 'parent',
        text: 'Clear and simple. Do we need any documents to check seats?',
        time: '9:19 pm',
      },
      {
        id: 'a4',
        sender: 'school',
        text: 'Just bring a copy of the birth certificate when you visit. We have noted your message for our front desk.',
        time: '9:19 pm',
      },
    ],
  },
  {
    id: 'steps',
    tabLabel: 'Admission steps',
    headerName: 'Your School Desk',
    headerStatus: 'On WhatsApp',
    messages: [
      {
        id: 's1',
        sender: 'parent',
        text: 'Good evening. How do we apply for admissions for the new year?',
        time: '11:05 pm',
      },
      {
        id: 's2',
        sender: 'school',
        text: 'Good evening! Applying takes three easy steps: share your child’s grade, visit our campus, and complete the admission form with our desk.',
        time: '11:05 pm',
      },
      {
        id: 's3',
        sender: 'parent',
        text: 'Can you note down our number so your team can call tomorrow?',
        time: '11:06 pm',
      },
      {
        id: 's4',
        sender: 'school',
        text: 'Done. Your enquiry is logged for our admissions team to follow up during school hours.',
        time: '11:06 pm',
      },
    ],
  },
];

export const MARQUEE_ROW_1 = [
  'The Night Enquiry Fix',
  'Fee Replies on WhatsApp',
  'Age Limit Answers',
  'Admission Steps',
];

export const MARQUEE_ROW_2 = [
  'For Schools and Preschools',
  'Runs on your WhatsApp',
];

export interface ChangeCardItem {
  id: string;
  icon: 'wallet' | 'calendar' | 'clipboard';
  heading: string;
  description: string;
}

export const WHAT_CHANGES_ITEMS: ChangeCardItem[] = [
  {
    id: 'fees',
    icon: 'wallet',
    heading: 'Your fee questions wait until morning',
    description:
      'Parents who message your school late at night get your approved fee details on WhatsApp right away, so they stay warm and informed instead of moving on.',
  },
  {
    id: 'age',
    icon: 'calendar',
    heading: 'Your staff answer the same age check again and again',
    description:
      'Your WhatsApp bot shares your exact grade eligibility and age cut-offs automatically at any hour, saving your admissions team repetitive calls.',
  },
  {
    id: 'steps',
    icon: 'clipboard',
    heading: 'Your front desk wakes up to a flood of messages',
    description:
      'Every parent receives your clear admission steps overnight. Your team walks in to organized enquiries instead of an overflowing inbox.',
  },
];

export interface SampleBuildItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  overlaySender: string;
  overlayText: string;
  overlayTag: string;
  whatYouGet: string;
  whatChanges: string;
}

export const SAMPLE_BUILDS: SampleBuildItem[] = [
  {
    id: 'build-fees',
    title: 'Night fee replies on your WhatsApp',
    image: '/work-1.jpg',
    imageAlt:
      'An admissions coordinator at a private school reception desk smiling while reading a message on her phone in natural morning light',
    overlaySender: 'Night enquiry answered',
    overlayText: 'Fee guide shared for primary grades. Parent asked for a campus visit.',
    overlayTag: 'WhatsApp reply',
    whatYouGet:
      'A WhatsApp reply flow built from your school’s own fee details. You answer a few questions once and check every line before it goes live.',
    whatChanges:
      'Parents hear back at any hour with accurate information, and your front desk stops repeating the same fee explanation all morning.',
  },
  {
    id: 'build-age',
    title: 'Instant age limit checks by grade',
    image: '/work-2.jpg',
    imageAlt:
      'A private school principal in a handloom cotton saree standing calmly in a sunlit brick corridor glancing at her phone between meetings',
    overlaySender: 'Age check completed',
    overlayText: 'Birth month matched to your school’s grade chart. Ready for your desk.',
    overlayTag: 'Eligibility guide',
    whatYouGet:
      'Your school’s grade and age rules organized into clear, polite WhatsApp answers that you approve before parents ever see them.',
    whatChanges:
      'Parents know right away whether their child fits the grade they want, and your leadership team spends less time sorting basic eligibility questions.',
  },
  {
    id: 'build-steps',
    title: 'Guided admission steps, ready for parents',
    image: '/work-3.jpg',
    imageAlt:
      'A smiling mother leaving a tree-lined private school entrance after an admissions visit, holding her phone in one hand',
    overlaySender: 'Next steps sent',
    overlayText: 'Admission steps and document list delivered directly to the parent.',
    overlayTag: 'Admissions flow',
    whatYouGet:
      'A step-by-step admissions walk-through on your existing WhatsApp line, covering what documents to carry and how to move forward.',
    whatChanges:
      'Interested parents leave every late-night chat knowing exactly what to do next, keeping your admissions queue calm and clear.',
  },
];

export const CALCULATOR_DEFAULTS = {
  enquiries: 100,
  missedPercent: 25,
  avgMonthlyFee: 8000,
};

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Book your free audit call',
    description:
      'Pick a slot that suits your school week. We look at how parent enquiries come in today and where messages slip through after hours.',
  },
  {
    number: '02',
    title: 'Get your plan',
    description:
      'You leave the call knowing what to automate first, how the Night Enquiry Fix fits your admissions flow, and a clear price for your school.',
  },
  {
    number: '03',
    title: 'We set it up on your WhatsApp',
    description:
      'You answer a few short questions once and review every reply before it goes live. We handle the full setup on your WhatsApp.',
  },
];

export const AUDIT_CALL_TAKEAWAYS = [
  {
    title: 'Where you lose parents today',
    description:
      'We spot the exact gaps where night enquiries wait too long and turn cold before morning.',
  },
  {
    title: 'What to automate first',
    description:
      'A simple order for fees, age limits, and admission steps so your front desk feels relief quickly.',
  },
  {
    title: 'A clear price for your school',
    description:
      'A straight answer on cost tailored to your school’s size and enquiry setup, with no guesswork.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who',
    question: 'Who is this built for?',
    answer:
      'Ryze is built for private schools and preschools that get parent enquiries on WhatsApp and want every night message answered without crowding the front desk the next day.',
  },
  {
    id: 'cost',
    question: 'What does it cost?',
    answer:
      'Cost depends on your school and how you handle admissions enquiries. You get a tailored plan and a clear price on your free audit call.',
  },
  {
    id: 'setup',
    question: 'What do you set up for us?',
    answer:
      'We set up The Night Enquiry Fix on your school’s WhatsApp: a bot that answers parents at any hour with your fees, age limits, and admission steps. You answer a few questions once and check every message before it goes live, and we do the rest.',
  },
  {
    id: 'start',
    question: 'How do we get started?',
    answer:
      'Click any "Book a free audit call" button on this page to choose a time with Rriddhi. On the call, we review your enquiry flow and walk you through your plan.',
  },
];
