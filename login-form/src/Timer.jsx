import dayjs from 'dayjs';
import { useState, useEffect } from 'react'
export function Timer() {
  const [time, setTime] = useState(dayjs().format("HH:mm:ss"));
  useEffect(() => {
    setInterval(() => {
      let timer = dayjs().format("HH:mm:ss");
      setTime(timer);
    }, 1000)
  }, [])
  return (
    <p>Current time is: {time}</p>
  );
}

