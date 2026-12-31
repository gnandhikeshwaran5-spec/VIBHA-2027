import { event } from '../../data/event.js';
import { useCountdown } from '../../hooks/useCountdown.js';
import './Countdown.css';

export default function Countdown() {
  const time = useCountdown(event.countdownTo);
  if (!time) return null;

  const parts = [
    ['Days', time.days],
    ['Hours', time.hours],
    ['Minutes', time.minutes],
    ['Seconds', time.seconds],
  ];

  return (
    <div className="countdown" role="timer" aria-label="Time until 28th January 2027 in India">
      <span className="countdown-title">Countdown to VIBHA’27</span>
      {parts.map(([label, value]) => (
        <span key={label}>
          {/* A new key replays the roll-in each time the number changes */}
          <strong key={value}>{String(value).padStart(2, '0')}</strong>
          {label}
        </span>
      ))}
    </div>
  );
}
