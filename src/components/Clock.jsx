import React, { useState, useEffect } from "react";
import  "./Clock.css"; 

function Clock() {
  const [CurrentTime, setCurrentTime] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const updateTime = () => {
    const t = new Date();

    let h = t.getHours();
    let m = t.getMinutes();
    let s = t.getSeconds();

    const AmPm = h > 12 ? "PM" : "AM";

    // Convert 24h to 12h format
    // if h = 15 -> 15 % 12 = 3 (remainder)

    h = h % 12 || 12;

    const hh = String(h).padStart(2, "0");
    const mm = String(m).padStart(2, "0");
    const ss = String(s).padStart(2, "0");

    const time = `${hh} : ${mm} : ${ss} ${AmPm}`;

    setCurrentTime(time);
  };

  useEffect(() => {
    if (!isRunning) {
      console.log("Clock is running");
      updateTime();

      const timer = setInterval(updateTime, 1000);

      return () => clearInterval(timer);
    }
  }, [isRunning]);

  return (
    <div>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Stop" : "Start"}
      </button>
      {CurrentTime}
    </div>
  );
}

export default Clock;
