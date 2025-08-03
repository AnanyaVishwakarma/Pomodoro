import { useState } from "react";
import "./TaskList.css";

function TaskList() {
  const [taskInput, setTaskInput] = useState(""); // stores what the user is typing
  const [tasks, setTasks] = useState([]); // is an array of all added tasks

  const handleAddTask = () => {
    const trimmed = taskInput.trim();
    if (trimmed !== "") {
      setTasks([...tasks, { text: trimmed, completed: false }]);
      setTaskInput(""); //clear input
    }
  };

  const handleDelete = (indexToDelete) => {
    const newTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(newTasks);
  };

  const toggleComplete = (indexToToggle) => {
    const newTasks = [...tasks];
    newTasks[indexToToggle].completed = !newTasks[indexToToggle].completed;
    setTasks(newTasks);
  };

  return (
    <div className="notepad">
      <h2 className="taskHead">Task List</h2>
      <div>
        <input
          type="text"
          id="taskInput"
          placeholder="Add your task"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />
        <button className="addBtn" onClick={handleAddTask}>+</button>
      </div>
      <ul id="taskList">
        {tasks.map((task, index) => (
          <li key={index} onClick={() => toggleComplete(index)}>
            {task.text}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(index);
              }}
              className  = "remove"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
