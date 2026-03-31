import React, { useState, useEffect } from "react";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const username = "ange-ibarra";

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = () => {
    fetch(`https://playground.4geeks.com/todo/users/${username}`)
      .then(res => {
        if (res.status === 404) {
          createUser();
        } else {
          getTasks();
        }
      })
      .catch(err => console.log(err));
  };

  const createUser = () => {
    fetch(`https://playground.4geeks.com/todo/users/${username}`, {
      method: "POST"
    })
      .then(() => getTasks())
      .catch(err => console.log(err));
  };

  const getTasks = () => {
    fetch(`https://playground.4geeks.com/todo/users/${username}`)
      .then(res => res.json())
      .then(data => setTasks(data.todos))
      .catch(err => console.log(err));
  };

  const addTask = (text) => {
    if (text.trim() === "") return;

    const newTask = {
      label: text,
      is_done: false
    };

    fetch(`https://playground.4geeks.com/todo/todos/${username}`, {
      method: "POST",
      body: JSON.stringify(newTask),
      headers: {
        "Content-Type": "application/json"
      }
    })
      .then(() => getTasks())
      .catch(err => console.log(err));
  };

  const deleteTask = (id) => {
    fetch(`https://playground.4geeks.com/todo/todos/${id}`, {
      method: "DELETE"
    })
      .then(() => getTasks())
      .catch(err => console.log(err));
  };

  const clearAllTasks = () => {
    const promises = tasks.map(task =>
      fetch(`https://playground.4geeks.com/todo/todos/${task.id}`, {
        method: "DELETE"
      })
    );

    Promise.all(promises)
      .then(() => getTasks())
      .catch(err => console.log(err));
  };

  return (
    <div className="container">
      <h1>ToDo List</h1>

      <input
        className="form-control"
        placeholder="Escribe una tarea y presiona Enter"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            addTask(e.target.value);
            e.target.value = "";
          }
        }}
      />

      <ul className="list-group mt-3">
        {tasks.map(task => (
          <li
            key={task.id}
            className="list-group-item d-flex justify-content-between"
          >
            {task.label}
            <button
              className="btn btn-danger btn-sm"
              onClick={() => deleteTask(task.id)}
            >
              X
            </button>
          </li>
        ))}
      </ul>

      <button
        className="btn btn-warning mt-3"
        onClick={clearAllTasks}
      >
        Delete all tasks
      </button>
    </div>
  );
};

export default Home;
