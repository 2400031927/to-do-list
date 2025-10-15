import React, { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      minHeight: "100vh",
      backgroundColor: "#f0f4f8",
      fontFamily: "Arial, sans-serif",
      paddingTop: "50px"
    }}>
      <h1 style={{ color: "#333" }}>To-Do List</h1>
      <div>
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ padding: "5px", width: "200px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button
          onClick={addTask}
          style={{
            padding: "5px 10px",
            marginLeft: "5px",
            borderRadius: "4px",
            border: "none",
            backgroundColor: "#4CAF50",
            color: "white",
            cursor: "pointer"
          }}
        >
          Add
        </button>
      </div>

      <ul style={{ marginTop: "20px", listStyle: "none", padding: 0, width: "250px" }}>
        {tasks.map((t, index) => (
          <li key={index} style={{
            backgroundColor: "#fff",
            marginBottom: "10px",
            padding: "10px",
            borderRadius: "5px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
