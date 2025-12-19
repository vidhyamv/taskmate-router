import { useEffect, useState } from 'react'
import { Routes, Route } from "react-router-dom"
import { Home, Tasks, TaskDetail, About, PageNotFound } from "./../pages"

function AllRoutes() {

  //parse json to array
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasklist")) || []);
  const [filteredTasks, setFilteredTasks] = useState(tasks); // new state for filtering

  //call this useEffect every time state update
  useEffect(() => {
    //conver task array to json
    localStorage.setItem("tasklist", JSON.stringify(tasks));
    setFilteredTasks(tasks);
  },[tasks]);

  // what ever select that store here. to play with it - edit
  const [task, setTask] = useState({});

  return (
    <Routes>
      <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} task={task} setTask={setTask} filteredTasks={filteredTasks} setFilteredTasks={setFilteredTasks} />} />
      <Route path="/tasks" element={tasks.length > 0 ? <Tasks tasks={tasks} setTasks={setTasks} /> : <Home />}/>
      <Route path="/taskdetail/:id" element={<TaskDetail />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

export default AllRoutes
