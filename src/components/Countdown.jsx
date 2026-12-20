import { useEffect, useState } from 'react';
import '../styles/Countdown.css';

function Countdown({ target }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const diff = target.getTime() - now;
  if (diff <= 0) {
    return <span className="countdown-live">Happening now</span>;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const units = [
    { label: 'Days', value: Math.floor(totalSeconds / 86400) },
    { label: 'Hours', value: Math.floor((totalSeconds % 86400) / 3600) },
    { label: 'Mins', value: Math.floor((totalSeconds % 3600) / 60) },
    { label: 'Secs', value: totalSeconds % 60 },
  ];

  return (
    <div className="countdown" role="timer" aria-label="Time until the event starts">
      {units.map((unit) => (
        <div key={unit.label} className="countdown-unit">
          <span className="countdown-value">{String(unit.value).padStart(2, '0')}</span>
          <span className="countdown-label">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}

export default Countdown;