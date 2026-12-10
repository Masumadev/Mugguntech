import moment from 'moment-timezone';

export function getTimeForZone(timezone) {
  const now = moment().tz(timezone);
  return {
    hours: now.hours(),
    minutes: now.minutes(),
    seconds: now.seconds(),
    timeString: now.format('hh:mm:ss A'),
  };
}