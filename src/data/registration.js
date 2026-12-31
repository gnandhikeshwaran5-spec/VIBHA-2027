import { agendaDays } from './agenda.js';

// The session details below come from agenda.js, so a change there shows here too.
const [day1, day2] = agendaDays.map((day) => day.sessions);
const masterclasses = day1.filter(({ type }) => type?.startsWith('Masterclass'));
const dayHours = `${day2[0].start} to ${day2.at(-1).end}`;

/** The main conclave sessions whose type contains `word`. */
const ofType = (word) => day2.filter(({ type }) => type?.includes(word));
/** Their names in one line, without the part after the dash. */
const names = (word) =>
  ofType(word)
    .map(({ title }) => title.split(' – ')[0])
    .join(', ');
const withTime = ({ start, end, type, title, venue }) => ({
  label: `${start} to ${end}`,
  title: type ?? title,
  text: type ? title : venue,
});

const MASTERCLASS_TOPICS = {
  'Idea to Product': 'Turn an idea into a working product that people want to use.',
  'Idea to Patent': 'Protect an idea and follow the path from first concept to patent.',
};

// The registration tabs, in order. `button` is the text on the tab's button.
// Add `url: 'https://…'` to a tab to give it its own form.
export const registrationTypes = [
  {
    id: 'delegates',
    label: 'Delegates',
    title: 'Attend as a Delegate',
    date: '29th January 2027',
    time: dayHours,
    text: 'For students, aspiring entrepreneurs and anyone curious about startups. Spend a day with the people who build, fund and guide them.',
    programme: {
      title: 'Unlock Your Benefits',
      rows: [
        { label: 'Panel Discussions', text: names('Panel') },
        { label: 'Keynote Sessions', text: names('Keynote') },
        { label: 'Fireside Chats', text: names('Fireside') },
        { label: 'MoUs and Product Launches', text: ofType('MoUs')[0]?.text },
        { label: 'Startup Expo', text: 'Discover innovative startup products and meet the minds behind them' },
        { label: 'Networking', text: 'Lunch and high tea with founders, investors and speakers' },
      ],
    },
    button: 'Register as a Delegate',
    url: 'https://forms.gle/YEufo5Bm9upYSWgXA',
  },
  {
    id: 'expo',
    label: 'Expo',
    title: 'Exhibit at the Startup Expo',
    date: '29th January 2027',
    time: dayHours,
    text: 'Showcase your innovative products and technologies, demonstrate their real-world impact and connect with the startup ecosystem.',
    benefits: [
      'Demonstrate your product to 500+ delegates',
      'Get direct feedback from potential customers',
      'Start conversations with investors and mentors',
    ],
    programme: {
      title: 'On the Agenda at the Expo Arena',
      rows: day2.filter(({ venue }) => venue?.includes('Expo Arena')).map(withTime),
    },
    button: 'Register for the Expo',
    url: 'https://forms.gle/k7gH8Ft1LWaAtDFx7',
  },
  {
    id: 'masterclass',
    label: 'Masterclass',
    title: 'Join a Masterclass',
    date: '28th January 2027',
    text: 'Two Masterclasses for students and aspiring entrepreneurs on the day before the main Conclave.',
    programme: {
      title: 'The Two Masterclasses',
      rows: masterclasses.map(({ type, title, start, end, venue, text }) => ({
        label: type,
        title,
        text: MASTERCLASS_TOPICS[title],
        note: start ? [`${start} to ${end}`, venue].filter(Boolean).join(', ') : text,
      })),
    },
    button: 'Register for a Masterclass',
    url: 'https://forms.gle/cRwwCEdcmGjEdUGg7',
  },
  {
    id: 'sponsors',
    label: 'Sponsors',
    title: 'Sponsor VIBHA’27',
    date: '28th & 29th January 2027',
    text: 'An opportunity for companies to champion emerging entrepreneurs and empower the startup ecosystem across Erode and Tamil Nadu.',
    benefits: [
      'Introduce your brand to 500+ delegates',
      'Connect with student talent and new founders',
      'Support the region’s startup ecosystem',
    ],
    programme: {
      title: 'Sessions to Look Out For',
      rows: [...ofType('Corporate'), ...ofType('MoUs'), ...ofType('High Tea')].map(withTime),
    },
    button: 'Register as a Sponsor',
    url: 'https://forms.gle/zMLbfJHq3DawToAj6',
  },
  {
    id: 'partner',
    label: 'Partner',
    title: 'Partner with the Conclave',
    date: '28th & 29th January 2027',
    text: 'An opportunity for incubators, institutions, communities, industry associations and corporates to collaborate with VCET and strengthen the entrepreneurial ecosystem.',
    benefits: [
      'Work alongside VCET and its ecosystem partners',
      'Meet startups that could join your programmes',
      'Empower tomorrow’s entrepreneurs',
    ],
    programme: {
      title: 'Sessions to Look Out For',
      rows: [...ofType('Incubator'), ...ofType('Corporate'), ...ofType('MoUs')].map(withTime),
    },
    button: 'Register as a Partner',
    url: 'https://forms.gle/FXxJhnWb4QTBJLLPA',
  },
];
