import { useState, useEffect, useRef } from 'react';

export function useTimer() {
  const [seconds, setSeconds] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const formatTime = () => {
    const mins = Math.floor(seconds / 60);
    if (mins < 1) return 'less than a minute';
    if (mins === 1) return '1 minute';
    return `${mins} minutes`;
  };

  return { seconds, formatTime };
}
