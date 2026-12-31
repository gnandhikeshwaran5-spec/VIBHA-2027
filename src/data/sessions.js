// `art` names a drawing in components/Art/cardScenes.jsx.
// `inHero` sessions are the cards on the first page. `inHighlights` sessions are
// listed under Event highlights, in this order. The text of a session is its
// `description`, a bullet list of `points` and a centred `note`. Each is optional.
const sessions = [
  {
    id: 'conclave',
    title: 'Conclave',
    day: 29,
    art: 'conclave',
    inHero: true,
    inHighlights: true,
    points: [
      'Panel Discussions',
      'Keynote Sessions',
      'Fireside Chats',
      'Product Launch',
      'MoU Exchanges',
    ],
    note: 'All in One Day',
  },
  {
    id: 'expo',
    title: 'Startup Expo',
    day: 29,
    art: 'expo',
    inHero: true,
    inHighlights: true,
    points: [
      'Meet startup founders',
      'Explore innovative products',
      'Experience live demos',
      'Discover startup journeys',
    ],
  },
  {
    id: 'hackathon',
    title: 'Hackathon Finals',
    day: 28,
    art: 'hackathon',
    inHero: true,
    inHighlights: true,
    detailsLink: { href: '#hackathon', label: 'Hackathon Details' },
    points: [
      '30 teams from 10 colleges',
      'Working prototypes',
      'Prototype functionality',
      'Real-world applications',
    ],
  },
  {
    id: 'masterclasses',
    title: 'Masterclasses',
    day: 28,
    art: 'masterclass',
    inHero: true,
    inHighlights: true,
    description:
      'Focused on empowering students and aspiring entrepreneurs to transform ideas into impactful ventures.',
    points: [
      { label: 'Masterclass 1', text: 'Idea to Product' },
      { label: 'Masterclass 2', text: 'Idea to Patent' },
    ],
    note: 'Speakers will be announced here',
  },
  {
    id: 'launch',
    title: 'Startup Product Launch',
    shortTitle: 'Product Launch',
    day: 29,
    art: 'launch',
    inHero: true,
    description:
      'See a new product unveiled at VIBHA’27. Hear from the team about the customer need that shaped its design.',
  },
];

export const heroSessions = sessions.filter((session) => session.inHero);
export const highlights = sessions.filter((session) => session.inHighlights);
