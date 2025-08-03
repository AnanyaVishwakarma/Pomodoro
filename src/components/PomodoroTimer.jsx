import { useState, useEffect } from "react";
import "./PomodoroTimer.css";


function PomodoroTimer (){
      const[minutes, setMinutes] = useState(25);
      const[seconds, setSeconds] = useState(0);
      const[isRunning, setIsRunnig] = useState(false);

      const toggleTimer = () => {
        setIsRunnig(!isRunning);
      }

      useEffect(() =>{
        let timer = null;
        if(isRunning){
          timer = setInterval(() =>{
            if(seconds === 0){
              if(minutes === 0){
                clearInterval(timer);
                setIsRunnig(false);
                const alarm = document.getElementById("alarmSound");
                if(alarm) alarm.play();
              }else{
                setMinutes((prev) => prev - 1);
                setSeconds(59);
              }
            }else{
              setSeconds((prev)=> prev -1);
            }
          }, 1000);
        }
        return () => clearInterval(timer);
      }, [isRunning, seconds, minutes]);

      const resetTimer = () =>{
        setIsRunnig(false);
        setMinutes(25);
        setSeconds(0);
      };

    return (
    <div className="clock">
      <div className="today-day" id="todayDay"></div>
      <div className="time">
        {minutes.toString().padStart(2, "0")}:
        {seconds.toString().padStart(2, "0")}
      </div>

      <div className="status-message" id="statusMessage"></div>
      
      <div className="startBtn">
        <button onClick={toggleTimer} title="Press spacebar to start/pause" className="start">{isRunning ? "Pause" : "Start"}</button>
        <button onClick={resetTimer} className="reset" id="resetBtn">RESET</button>

      </div>
    <audio id="alarmSound" src="/Ring.mp3" preload="auto" />
    </div>
    );
}

export default PomodoroTimer;