'use client';
import { getTimeForZone } from '@/utility/getTimeZone';
import { useEffect, useState } from 'react';

export default function AnalogClock({ timezone = 'Asia/Kolkata', city = 'Local' }) {
  const [time, setTime] = useState(getTimeForZone(timezone));
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeForZone(timezone));
    }, 1000);

    return () => clearInterval(interval);
  }, [timezone]);
  const { hours, minutes, seconds, timeString } = time;

  let currentTime;
  if (timeString) {
    currentTime = new Date(timeString);
  } else {
    currentTime = new Date(); 
  }

  if (isNaN(currentTime)) {
    currentTime = new Date(); 
  }


  // ✅ Timezone -> Locale map
  const tzToLocaleMap = {
    "Asia/Kolkata": "en-IN",
    "America/New_York": "en-US",
    "America/New_York": "en-Us",
    "Asia/Shanghai": "en-CN",
    "America/Los_Angeles": "en-US",
    "Europe/London": "en-GB"
  };

  const locale = tzToLocaleMap[timezone] || "en-US";


  const formattedDate = new Intl.DateTimeFormat(locale, {
    timeZone: timezone,
    month: "long",
    day: "2-digit",
    year: "numeric"
  }).format(currentTime);

  const customFormattedDate = formattedDate;  

  const hourDeg = (hours % 12) * 30 + minutes * 0.5;
  const minuteDeg = minutes * 6;
  const secondDeg = seconds * 6;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className='countryname'>{city}</div>
      <div className="clock-body">
        <div className="hours">
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(6deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(12deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(18deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(24deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(30deg)`}}>
            <div style={{transform: `rotate(-30deg)` }}>1</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(36deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(42deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(48deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(54deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(60deg)`}}>
            <div style={{transform: `rotate(-60deg)`}}>2</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(66deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(72deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(78deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(84deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(90deg)`}}>
            <div style={{transform: `rotate(-90deg)`}}>3</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(96deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(102deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(108deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(114deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(120deg)`}}>
            <div style={{transform: `rotate(-120deg)`}}>4</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(126deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(132deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(138deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(144deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(150deg)`}}>
            <div style={{transform: `rotate(-150deg)`}}>5</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(156deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(162deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(168deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(174deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(180deg)`}}>
            <div style={{transform: `rotate(-180deg)`}}>6</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(186deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(192deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(198deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(204deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(210deg)`}}>
            <div style={{transform: `rotate(-210deg)`}}>7</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(216deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(222deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(228deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(234deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(240deg)`}}>
            <div style={{transform: `rotate(-240deg)`}}>8</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(246deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(252deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(258deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(264deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(270deg)`}}>
            <div style={{transform: `rotate(-270deg)`}}>9</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(276deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(282deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(288deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(294deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(300deg)`}}>
            <div style={{transform: `rotate(-300deg)`}}>10</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(306deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(312deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(318deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(324deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(330deg)`}}>
            <div style={{transform: `rotate(-330deg)`}}>11</div>
          </div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(336deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(342deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(348deg)`}}></div>
          <div className="minute-bar" style={{transform: `translateX(-50%) rotate(354deg)`}}></div>
          <div className="hour-number" style={{transform: `translateX(-50%) rotate(360deg)`}}>
            <div style={{transform: `rotate(-360deg)`}}>12</div>
          </div>
        </div>
        <div className="disc disc-top"></div>
        <div className="disc disc-bottom"></div>
        <div className="hand second" style={{transform: `translateX(-50%) rotate(${secondDeg}deg)`}}></div>
        <div className="hand minute" style={{transform: `translateX(-50%) rotate(${minuteDeg}deg)`}}></div>
        <div className="hand hour" style={{transform: `translateX(-50%) rotate(${hourDeg}deg)`}}></div>
      </div>
      <div className="countrytime">{timeString}</div>
      <div className="countryDate text-[var(--theme-color)]">{customFormattedDate}</div>
    </div>
  );
}
