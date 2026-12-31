// The full agenda visitors can download. To update it, replace this file in `public`.
export const agendaPdf = {
  url: `${import.meta.env.BASE_URL}Vibha-27-Agenda.pdf`,
  fileName: 'Vibha-27-Agenda.pdf',
};

// The day shown when the page loads.
export const openDay = 'day-1';

// Add `start`, `end` and `venue` to a session once they are known.
export const agendaDays = [
  {
    id: 'day-1',
    label: 'Day 1',
    date: '28th January 2027',
    dateTime: '2027-01-28',
    summary: 'Masterclasses and Hackathon Finals. This is a tentative agenda.',
    sessions: [
      {
        type: 'Masterclass 1',
        title: 'Idea to Product',
        text: 'Speaker and venue to be announced.',
      },
      {
        type: 'Masterclass 2',
        title: 'Idea to Patent',
        text: 'Speaker and venue to be announced.',
      },
      {
        type: 'Pre-Conclave Activity',
        title: 'Hackathon Finals',
        text: '30 teams from 10 colleges demonstrate the prototypes they have built.',
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    date: '29th January 2027',
    dateTime: '2027-01-29',
    summary: 'The Entrepreneurship Conclave, 9:00 AM to 7:00 PM. This is a tentative agenda.',
    sessions: [
      {
        start: '9:00 AM',
        end: '10:00 AM',
        venue: 'Registration Desk & Expo Arena',
        title: 'Delegate Registration',
      },
      {
        start: '10:00 AM',
        end: '11:00 AM',
        venue: 'Main Auditorium',
        title: 'Grand Inauguration',
      },
      {
        start: '11:00 AM',
        end: '11:45 AM',
        venue: 'Main Auditorium',
        type: 'Investor Panel',
        title: 'The Road to Investment – Turning Ideas into Investable Opportunities',
        text: 'Funding, investor expectations, business valuation and investment readiness.',
      },
      {
        start: '11:45 AM',
        end: '12:00 PM',
        venue: 'Main Auditorium',
        type: 'Keynote Session 1',
        title: 'Innovation to Impact – Shaping the Future of Startups',
        text: 'How innovation and new technologies become real solutions and businesses.',
      },
      {
        start: '12:00 PM',
        end: '12:45 PM',
        venue: 'Main Auditorium',
        type: 'Founder Panel',
        title: 'Beyond the Metros – Building Businesses Beyond Boundaries',
        text: 'Founders on building and scaling sustainable enterprises outside metropolitan cities.',
      },
      {
        start: '12:45 PM',
        end: '1:15 PM',
        venue: 'Main Auditorium',
        type: 'Fireside Chat 1',
        title: 'Behind the Startup – Stories, Struggles & Success',
        text: 'The challenges, critical decisions and lessons behind real entrepreneurial journeys.',
      },
      {
        start: '1:15 PM',
        end: '2:30 PM',
        venue: 'Dining Hall & Expo Arena',
        type: 'Lunch & Networking',
        title: 'Connect • Collaborate • Create',
        text: 'Meet entrepreneurs, investors, founders and industry professionals over lunch.',
      },
      {
        start: '2:30 PM',
        end: '3:15 PM',
        venue: 'Main Auditorium',
        type: 'Incubator Panel',
        title: 'From Ideas to Enterprises – The Power of Startup Incubation',
        text: 'How mentorship, infrastructure and industry connections make ideas market-ready.',
      },
      {
        start: '3:15 PM',
        end: '3:30 PM',
        venue: 'Main Auditorium',
        type: 'Keynote Session 2',
        title: 'The Next Big Leap – Technology, Transformation & Tomorrow',
        text: 'Artificial intelligence, digital transformation and the future of business innovation.',
      },
      {
        start: '3:30 PM',
        end: '4:15 PM',
        venue: 'Main Auditorium',
        type: 'Corporate Panel',
        title: 'Corporate × Startup – Collaborating for Innovation and Growth',
        text: 'Industry partnerships, technology integration and corporate mentorship for startups.',
      },
      {
        start: '4:15 PM',
        end: '4:45 PM',
        venue: 'Main Auditorium',
        type: 'Fireside Chat 2',
        title: 'Women Who Lead – Breaking Barriers, Building Businesses',
        text: 'Leadership, investment access and inclusive support for women-led enterprises.',
      },
      {
        start: '5:00 PM',
        end: '6:00 PM',
        venue: 'Main Auditorium',
        type: 'Valedictory Ceremony, MoUs & Product Launches',
        title: 'Celebrating Innovation. Building Tomorrow.',
        text: 'Recognising achievements, signing MoUs and launching innovative products.',
      },
      {
        start: '6:00 PM',
        end: '7:00 PM',
        venue: 'VIP Lounge & Expo Arena',
        type: 'High Tea & Networking',
        title: 'Beyond the Conclave – Connect Today, Collaborate Tomorrow',
        text: 'Informal networking for speakers, entrepreneurs, investors and delegates.',
      },
    ],
  },
];
