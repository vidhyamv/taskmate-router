import './ShowTask.css'
import Todo from '../Todo/Todo'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function ShowTask({tasks, setTasks, task, setTask, filteredTasks, setFilteredTasks}) {
  
  function onReset() {
    setTasks([]);
  }
  return (
    <section className="show-task-container">
        <div className="task-header">
            <div className="task-count">
                <span className='title'>Todo</span>
                <span className='count'>{tasks?.length || 0}</span>
            </div>
            <div className="clear-button">
                <button onClick={onReset} className="btn btn-primary clear">Clear all</button>
            </div>
        </div>
        <ul className="task-list">
            { filteredTasks && filteredTasks.map((todo) => {
                return(
                    <Todo key={todo.id} todo={todo} tasks={tasks} setTasks={setTasks} task={task} setTask={setTask} />
                )
            }) }
        </ul>
    </section>
  )
}

export default ShowTask
