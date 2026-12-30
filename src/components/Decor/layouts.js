import {
  Bolt,
  Bulb,
  Burst,
  Dots,
  Gear,
  Laptop,
  Mic,
  Puzzle,
  Rays,
  Rocket,
} from './Motifs.jsx';

// Where the background shapes sit in each section.
//   x, y    centre of the shape, as a CSS position inside the section
//   size    width in px on a laptop (phones and tablets use 55%)
//   move    [x, y] px it drifts, and turn: degrees it rotates, as the section
//           scrolls from the bottom of the screen to the top
//   phone   { x, y } to place it elsewhere on phones and tablets, or false to leave it out
// Shapes that pass behind text use pale colours, so the text stays easy to read.
const PALE_PEACH = '#f9dfcc';
const PALE_TEAL = '#d3e6dc';
const PALE_YELLOW = '#f7e4b8';
const PALE_PURPLE = '#e9d8e6';
const ORANGE = '#f26a21';
const YELLOW = '#f4b324';
const TEAL = '#14998a';
const PURPLE = '#8a3a9b';

export const layouts = {
  hero: [
    { Shape: Rays, color: PALE_PEACH, x: '50%', y: '100%', size: 980, turn: 130, phone: { x: '50%', y: '30%' } },
    { Shape: Rocket, x: '14%', y: '78%', size: 92, move: [420, -900], phone: { x: '90%', y: '7%' }, phoneMove: [-60, -160] },
    { Shape: Dots, color: PALE_TEAL, x: '2%', y: '14%', size: 190, move: [0, 160], turn: 30, phone: { x: '4%', y: '3%' } },
    { Shape: Burst, color: PURPLE, x: '37%', y: '9%', size: 40, move: [0, 220], turn: 260, phone: { x: '6%', y: '9.5%' } },
    { Shape: Bolt, color: YELLOW, x: '96%', y: '86%', size: 62, move: [0, -320], turn: 40, phone: { x: '95%', y: '45%' } },
  ],
  chiefGuest: [
    { Shape: Rays, color: PALE_YELLOW, x: '50%', y: '58%', size: 1080, turn: 120 },
    { Shape: Bulb, x: '15%', y: '34%', size: 100, move: [60, -220], turn: 40, phone: { x: '10%', y: '16%' } },
    { Shape: Rocket, x: '85%', y: '62%', size: 104, move: [80, -420], turn: 20, phone: { x: '88%', y: '93%' }, phoneMove: [0, -60] },
    { Shape: Burst, color: PURPLE, x: '80%', y: '24%', size: 44, move: [0, 200], turn: 240, phone: false },
    { Shape: Dots, color: PALE_TEAL, x: '10%', y: '80%', size: 180, move: [0, -160], turn: 30 },
  ],
  speakers: [
    { Shape: Rays, color: PALE_YELLOW, x: '0%', y: '62%', size: 620, turn: 110 },
    { Shape: Mic, color: ORANGE, x: '96%', y: '14%', size: 84, move: [-30, 150], turn: 50, phone: { x: '90%', y: '3%' } },
    { Shape: Dots, color: PALE_PEACH, x: '99%', y: '82%', size: 200, move: [0, -170], turn: -30 },
    { Shape: Burst, color: TEAL, x: '3%', y: '12%', size: 44, move: [0, 180], turn: 220, phone: false },
  ],
  overview: [
    { Shape: Rays, color: '#20345f', x: '100%', y: '0%', size: 900, turn: 100 },
    { Shape: Dots, color: '#2a4274', x: '98%', y: '98%', size: 190, move: [0, -120], turn: 30 },
    { Shape: Bolt, color: YELLOW, x: '51%', y: '10%', size: 46, move: [0, 90], turn: 50, phone: { x: '92%', y: '3%' } },
  ],
  highlights: [
    { Shape: Rays, color: PALE_TEAL, x: '22%', y: '60%', size: 860, turn: -110, phone: { x: '100%', y: '40%' } },
    { Shape: Bulb, x: '86%', y: '17%', size: 104, move: [-40, 130], turn: 40, phone: { x: '88%', y: '6%' } },
    { Shape: Puzzle, color: PURPLE, x: '97%', y: '72%', size: 92, move: [-40, -260], turn: 90, phone: { x: '94%', y: '92%' } },
    { Shape: Burst, color: ORANGE, x: '3%', y: '14%', size: 46, move: [0, 240], turn: 240, phone: false },
  ],
  registration: [
    { Shape: Rays, color: '#f3dfc0', x: '100%', y: '100%', size: 880, turn: 110 },
    { Shape: Dots, color: '#e4d5b8', x: '0%', y: '34%', size: 140, move: [0, 190], turn: 30 },
    { Shape: Bolt, color: PURPLE, x: '97%', y: '24%', size: 58, move: [0, 220], turn: 50, phone: false },
    { Shape: Burst, color: ORANGE, x: '3%', y: '92%', size: 48, move: [30, -200], turn: 240, phone: false },
  ],
  // This screen holds still while its list scrolls, so the shapes only turn.
  agenda: [
    { Shape: Rays, color: PALE_PURPLE, x: '100%', y: '62%', size: 780, turn: -120 },
    { Shape: Gear, color: TEAL, x: '98.5%', y: '80%', size: 104, turn: 420, phone: { x: '97%', y: '15%' } },
    { Shape: Gear, color: YELLOW, x: '43%', y: '90%', size: 68, turn: -420, phone: false },
    { Shape: Rocket, x: '3%', y: '84%', size: 80, phone: false },
  ],
  hackathon: [
    { Shape: Rays, color: '#f8dac5', x: '100%', y: '100%', size: 820, turn: 110 },
    { Shape: Laptop, x: '92%', y: '16%', size: 104, move: [-20, 60], turn: 24, phone: { x: '86%', y: '94%' } },
    { Shape: Bolt, color: PURPLE, x: '34%', y: '94%', size: 44, move: [60, 0], turn: 60, phone: false },
  ],
  partners: [
    { Shape: Rays, color: PALE_YELLOW, x: '50%', y: '100%', size: 1080, turn: 90 },
    { Shape: Puzzle, color: TEAL, x: '9%', y: '17%', size: 88, move: [90, -60], turn: 80, phone: { x: '6%', y: '8%' } },
    { Shape: Puzzle, color: ORANGE, x: '91%', y: '17%', size: 88, move: [-90, -60], turn: -80, phone: { x: '94%', y: '8%' } },
  ],
};
