import { useState, useEffect } from 'react';

function App() {
  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('focus'); // focus or break
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          handleTimerEnd();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  });

  const handleTimerEnd = () => {
    setIsRunning(false);
    if (mode === 'focus') {
      setMode('break');
      setTime(5 * 60);
    } else {
      setMode('focus');
      setTime(25 * 60);
      setCycles((c) => c + 1);
    }
  };

  const formatTime = () => {
    const min = Math.floor(time / 60).toString().padStart(2, '0');
    const sec = (time % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  return (
    <div style={styles.container}>
      <h1>Pomodoro Timer</h1>
      <h2>{mode === 'focus' ? 'Focus Time' : 'Break Time'}</h2>
      <div style={styles.timer}>{formatTime()}</div>
      <div style={styles.buttons}>
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button onClick={handleReset}>Reset</button>
      </div>
      <p>Pomodoro Completed: {cycles}</p>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: 'sans-serif',
    TextAlign: 'center',
    color: '#5f75d8',
    marginTop: '50px',
    backgroundColor: '#e192b2',
    padding: '20px',
    borderRadius: '10px',
  },
  timer: {
    fontSize: '48px',
    margin: '20px 0',
  },
  buttons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
  },
};

export default App;
