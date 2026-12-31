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
    title: 'Attend as a delegate',
    date: '29 January 2027',
    time: dayHours,
    text: 'For students, aspiring entrepreneurs and anyone curious about startups. Spend a day with the people who build, fund and guide them.',
    programme: {
      title: 'What’s on',
      rows: [
        { label: 'Panel discussions', text: names('Panel') },
        { label: 'Keynote sessions', text: names('Keynote') },
        { label: 'Fireside chats', text: names('Fireside') },
        { label: 'MoUs and product launches', text: ofType('MoUs')[0]?.text },
        { label: 'Startup Expo', text: 'See startup products up close and meet the teams' },
        { label: 'Networking', text: 'Lunch and high tea with founders, investors and speakers' },
      ],
    },
    button: 'Register as a delegate',
    url: 'https://forms.gle/YEufo5Bm9upYSWgXA',
  },
  {
    id: 'expo',
    label: 'Expo',
    title: 'Exhibit at the Startup Expo',
    date: '29 January 2027',
    time: dayHours,
    text: 'For early-stage startups with a product or technology to show. Prepare a short demo of who it helps and how it works.',
    benefits: [
      'Demonstrate your product to 500+ delegates',
      'Get direct feedback from potential customers',
      'Start conversations with investors and mentors',
    ],
    programme: {
      title: 'On the agenda at the Expo Arena',
      rows: day2.filter(({ venue }) => venue?.includes('Expo Arena')).map(withTime),
    },
    button: 'Register for the Expo',
    url: 'https://forms.gle/k7gH8Ft1LWaAtDFx7',
  },
  {
    id: 'masterclass',
    label: 'Masterclass',
    title: 'Join a masterclass',
    date: '28 January 2027',
    text: 'Two masterclasses for students and aspiring entrepreneurs, on the day before the main conclave.',
    programme: {
      title: 'The two masterclasses',
      rows: masterclasses.map(({ type, title, start, end, venue, text }) => ({
        label: type,
        title,
        text: MASTERCLASS_TOPICS[title],
        note: start ? [`${start} to ${end}`, venue].filter(Boolean).join(', ') : text,
      })),
    },
    button: 'Register for a masterclass',
    url: 'https://forms.gle/cRwwCEdcmGjEdUGg7',
  },
  {
    id: 'sponsors',
    label: 'Sponsors',
    title: 'Sponsor VIBHA 2027',
    date: '28 & 29 January 2027',
    text: 'For companies that want to support young entrepreneurs and early-stage startups in Erode and across Tamil Nadu.',
    benefits: [
      'Introduce your brand to 500+ delegates',
      'Connect with student talent and new founders',
      'Support the region’s startup ecosystem',
    ],
    programme: {
      title: 'Sessions to look out for',
      rows: [...ofType('Corporate'), ...ofType('MoUs'), ...ofType('High Tea')].map(withTime),
    },
    button: 'Register as a sponsor',
    url: 'https://forms.gle/zMLbfJHq3DawToAj6',
  },
  {
    id: 'partner',
    label: 'Partner',
    title: 'Partner with the conclave',
    date: '28 & 29 January 2027',
    text: 'For incubators, institutions, communities and industry bodies that want to work with VCET on the conclave.',
    benefits: [
      'Work alongside VCET and its ecosystem partners',
      'Meet startups that could join your programmes',
      'Help shape opportunities for young entrepreneurs',
    ],
    programme: {
      title: 'Sessions to look out for',
      rows: [...ofType('Incubator'), ...ofType('Corporate'), ...ofType('MoUs')].map(withTime),
    },
    button: 'Register as a partner',
    url: 'https://forms.gle/FXxJhnWb4QTBJLLPA',
  },
];
