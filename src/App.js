import "./App.css";
import PomodoroTimer from "./components/PomodoroTimer.jsx";
import TaskList from "./components/TaskList.jsx";
import { useState, useEffect } from "react";


function App() {
  const[darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);
  return (
    <div className="App">
      <h1>Pomodoro + Task App</h1>
      <button style={{backgroundColor: "#4dabf7", color: "white"}}  onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <PomodoroTimer />
      <TaskList />
    </div>
  );
}

export default App;