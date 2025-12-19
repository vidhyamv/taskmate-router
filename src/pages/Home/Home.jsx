// import { useEffect, useState } from 'react'
// import AddTask from './../../components/AddTask/Addtask'
import './Home.css'
// import ShowTask from '../../components/ShowTask/ShowTask'
import { AddTask, ShowTask } from "./../../components"

function Home({tasks, setTasks, task, setTask, filteredTasks, setFilteredTasks}) {

  // const [tasks, setTasks] = useState([
  //   {
  //       id: 1001,
  //       name:"Task1",
  //       time: "13:45:30 PM 06/15/2009"
  //   },{
  //       id: 1002,
  //       name:"Task2",
  //       time: "3:45:30 AM 06/15/2010"
  //   },{
  //       id: 1003,
  //       name:"Task3",
  //       time: "10:45:30 AM 06/15/2012"
  //   }
  // ]);

  return (
    <main>
      <AddTask tasks={tasks} setTasks={setTasks} task={task} setTask={setTask} filteredTasks={filteredTasks} setFilteredTasks={setFilteredTasks} />
      <ShowTask tasks={tasks} setTasks={setTasks} task={task} setTask={setTask} filteredTasks={filteredTasks} setFilteredTasks={setFilteredTasks} />
    </main>
  )
}

export default Home
