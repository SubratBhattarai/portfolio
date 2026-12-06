import './TickerTape.css';
import { useEffect, useState } from 'react';
import { TICKER } from '../../data/portfolio';

const CLOCK_FORMAT = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'America/Chicago',
  hour12: false,
});

function useDubuqueClock() {
  const [time, setTime] = useState(() => CLOCK_FORMAT.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(CLOCK_FORMAT.format(new Date())), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function TickerItems({ hidden }) {
  return (
    <ul className="ticker-list" aria-hidden={hidden || undefined}>
      {TICKER.map(({ symbol, value }) => (
        <li key={symbol} className="ticker-item">
          <span className="ticker-symbol">{symbol}</span>
          <span className="ticker-value">{value}</span>
          <span className="ticker-arrow" aria-hidden="true">▲</span>
        </li>
      ))}
    </ul>
  );
}

export default function TickerTape() {
  const time = useDubuqueClock();

  return (
    <div className="ticker" role="region" aria-label="Skill proficiency out of 100">
      <div className="ticker-clock">
        <span className="ticker-live" aria-hidden="true" />
        DBQ {time} CT
      </div>
      <div className="ticker-track">
        <div className="ticker-scroller">
          <TickerItems />
          <TickerItems hidden />
        </div>
      </div>
    </div>
  );
}
