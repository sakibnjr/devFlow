import { useEffect } from "react";
import { useState } from "react";

export default function Pomodoro() {
  const [time, setTime] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);

  const min = Math.floor(time / 60);
  const sec = time % 60;

  function startPomodoro() {
    setIsRunning(!isRunning);
  }

  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setTime((time) => time - 1);
    }, 1000);

    return () => clearInterval(id);
  }, [isRunning]);

  return (
    <section className="py-4 text-center">
      <p className="bg-rose-50 text-rose-500 inline px-4 py-1 rounded-xl text-center">
        Start your pomodoro timer here
      </p>

      <div className="h-96 flex items-center justify-center">
        <p className="text-4xl text-center">
          {min < 10 ? `0${Math.round(min)}` : `${Math.round(min)}`}:
          {sec < 10 ? `0${Math.round(sec)}` : `${Math.round(sec)}`}
        </p>
      </div>

      <button
        className="px-6 py-2 bg-rose-500 text-white"
        onClick={startPomodoro}
      >
        {isRunning ? "Stop" : "Start"}
      </button>
    </section>
  );
}
