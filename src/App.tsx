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

  const addMinute = () => {
    setTime((prev) => prev + 60); // Add 1 minute if clicked + btn
  };

  const minusMinute = () => {
    setTime((prev) => (prev > 60 ? prev - 60 : 0 )); // Subtract 1 minute if clicked - btn, but not go below 0
  };


  return (
    <div style={styles.container}>
      <h1>Pomodoro Timer</h1>
      <h2>{mode === 'focus' ? 'Focus Time' : 'Break Time'}</h2>
      <div style={styles.timers}>
      <button style={styles.changeMins} onClick={minusMinute}>-</button>
      <span style={styles.timer}>{formatTime()}</span>
      <button style={styles.changeMins} onClick={addMinute}>+</button>
      </div>
      <div style={styles.buttons}>
        <button style={styles.button} onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button style={styles.button} onClick={handleReset}>
          Reset
        </button>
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
  timers: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '10px'
  },
  changeMins: {
    backgroundColor: '#5f75d8',
    borderRadius: '25px',
    color: '#fff',
    border: '1px solid #5f75d8',
    cursor: 'pointer',
    flex: '0 0 auto',   // ⭐ IMPORTANT
    width: '35px',      // optional (makes it clean)
    height: '35px'
   
  },
  timer: {
    fontSize: '48px',
    margin: '20px 0',
  },
  buttons: {
    display: 'flex',
    justifyContent: 'flex-start',
    gap: '10px',
    color: '#de7aa1',
  },
  button: {
    backgroundColor: '#5f75d8',
    borderRadius: '25px',
    padding: '10px 20px',
    color: '#fff',
    border: '1px solid #5f75d8',
    cursor: 'pointer',
  }
};

export default App;
