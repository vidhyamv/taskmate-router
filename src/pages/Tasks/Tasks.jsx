import './Tasks.css'
import { Todo } from './../../components'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function Tasks({tasks, setTasks}) {
  
  return (
    <>
    <main>
      <h1 className='page-title'>Tasks</h1>
      <ul className="task-list">
        { tasks.map((todo) => {
            return(
              <Todo key={todo.id} todo={todo} tasks={tasks} setTasks={setTasks} />
            )
        }) }
          </ul>
      </main>
    </>    
  )
}

export default Tasks
