import React, { useState } from 'react'
import './Todo.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useNavigate } from 'react-router-dom';

function Todo({key, todo, tasks, setTasks, task, setTask}) {

  const navigate = useNavigate();

  function deleteAction(id) {
    const updatedTodo = tasks.filter((todo) => todo.id !== id)
    setTasks(updatedTodo);
  }
  
  function editAction(id) {
    const updatedTodo = tasks.find((todo) => todo.id === id);
    setTask(updatedTodo);
  }

  function handleStatus(e, id) {
    // console.log(e.target.checked);
    const updatedTasks = tasks.map((task) => task.id == id ? { ...task, status: e.target.checked } : task);
    setTasks(updatedTasks);
  }

  return (
    <li className='task'>
      <div className="task-details">
        <div className="status">
          <input type="checkbox" checked={todo.status ? "checked" : ""} value={todo.status || false} id="status" name="status" onChange={(e) => {handleStatus(e, todo.id)} }/>
        </div>
        <div className="other">
          <div className="task-title"><a href={`/taskdetail/${todo.name}`}>{todo.name}</a></div>
          <div className="task-date">{todo.time}</div>
        </div>
      </div>
      <div className="operations">
          <a onClick={() => editAction(todo.id)} className="task-edit"><i className="bi bi-pencil-square" style={{ color: "blue" }}></i></a>
          <a onClick={() => deleteAction(todo.id)} className="task-delete"><i  className="bi bi-trash3-fill" style={{ color: "red" }}></i></a>
      </div>
    </li>
  )
}

export default Todo
