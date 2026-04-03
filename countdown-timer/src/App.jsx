import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0 && running) {
      setRunning(false);

      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Timer Completed!");
      } else {
        alert("Timer Completed!");
      }
    }

    return () => clearInterval(timer);
  }, [running, timeLeft]);

  const startTimer = () => {
    const total =
      Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
    setTimeLeft(total);
    setRunning(true);

    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  };

  const pauseTimer = () => {
    setRunning(false);
  };

  const resetTimer = () => {
    setRunning(false);
    setTimeLeft(0);
    setHours("");
    setMinutes("");
    setSeconds("");
  };

  const format = (num) => String(num).padStart(2, "0");

  const displayHours = format(Math.floor(timeLeft / 3600));
  const displayMinutes = format(Math.floor((timeLeft % 3600) / 60));
  const displaySeconds = format(timeLeft % 60);

  return (
    <div className="container">
      <h1>Countdown Timer</h1>

      {!running && timeLeft === 0 && (
        <div className="inputs">
          <input
            type="number"
            placeholder="HH"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            aria-label="Hours"
          />

          <input
            type="number"
            placeholder="MM"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            aria-label="Minutes"
          />

          <input
            type="number"
            placeholder="SS"
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
            aria-label="Seconds"
          />

          <button onClick={startTimer}>Start</button>
        </div>
      )}

      {(running || timeLeft > 0) && (
        <div className="timer">
          <h2>
            {displayHours}:{displayMinutes}:{displaySeconds}
          </h2>

          {running ? (
            <button onClick={pauseTimer}>Pause</button>
          ) : (
            <button onClick={() => setRunning(true)}>Start</button>
          )}

          <button onClick={resetTimer}>Reset</button>
        </div>
      )}
    </div>
  );
}

export default App;