export default function ShowTask({ taskList, setTaskList, task, setTask }) {

  function handleEdit(id) {
    const selectedTask = taskList.find((todo) => todo.id === id);
    setTask(selectedTask);
  }

  function handleDelete(id) {
    const updatedTaskList = taskList.filter((todo) => todo.id !== id);
    setTaskList(updatedTaskList);
  }

  return (
    <section className="showTask">
      <div className="head">
        <div>
          <span className="title">Todo</span>
          <span className="count">{taskList.length}</span>
        </div>

        <button
          className="clearAll"
          onClick={() => setTaskList([])}
        >
          Clear All
        </button>
      </div>

      <ul>
        {taskList.length === 0 ? (
          <p>No Tasks Available</p>
        ) : (
          taskList.map((task) => (
            <li key={task.id}>
              <p>
                <span className="name">{task.name}</span>
                <span className="time">{task.time}</span>
              </p>

              <i
                // className="bi bi-pencil-square"
                onClick={() => handleEdit(task.id)}
              ></i>

              <i
                // className="bi bi-trash"
                onClick={() => handleDelete(task.id)}
              ></i>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}