import React, { useState, useRef, useEffect } from 'react'
import './AddTask.css'

function AddTask({tasks, setTasks, task, setTask, filteredTasks, setFilteredTasks}) {

  // const [masterTasks, setMasterTasks] = useState(JSON.parse(localStorage.getItem("tasklist")) || []);

  const inputRef = useRef(null);

  // focus when add or edit
  useEffect(() => {
    inputRef.current.focus();
  }, [task]);

  // document.getElementById("task").focus();

  function onSubmit(e) {
    e.preventDefault();
    //seperate add and update
    if(task.id) {
        const date = new Date();
        const updatedTask = tasks.map((todo) => 
            todo.id === task.id ? {id: task.id, name: task.name, time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`, status: task.status} : todo)
        setTasks(updatedTask);
        setTask({});
    }else {
        const date = new Date();
        const newTask = {
            id: Math.floor(Math.random()*10000),
            name: e.target.task.value,
            time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`,
            status: false
        }
        if(!newTask.name) return
        setTasks([...tasks, newTask]);
        console.log(false)
        e.target.task.value = "";
        setTask({});
    }
    // e.target.reset();
  }

  function changeStatus(e) {
    const value = e.target.value;
    if (value === "") {
      setFilteredTasks(tasks);
    } else if (value === "true") {
      setFilteredTasks(tasks.filter(todo => todo.status === true));
    } else {
      setFilteredTasks(tasks.filter(todo => todo.status === false));
    }
  }

  return (
    <section className='add-task-form'>
      <div className="add-form-container">
        <form onSubmit={onSubmit} className="add-form" >
            {/* // if value id undefined after setTask({}); . value should empty value={task.name || ""} */}
            <input type="text" id='task' value={task?.name || ""} name='task' placeholder='Add Task' maxLength="25" className="form-input" onChange={e => setTask({...task, name: e.target.value})} autocomplete="off"  ref={inputRef} />
            <button className="btn btn-success">{task?.id ? 'Update' : 'Add'}</button>
        </form>
      </div>
      <div className="filter-container">
          <select defaultValue="All" name="status2" id="status2" className="status-filter" onChange={changeStatus}>
              <option value="">All</option>
              <option value="true">Completed</option>
              <option value="false">In progress</option>
          </select>
      </div>
    </section>
  )
}

export default AddTask
