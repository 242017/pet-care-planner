import TaskCard from './TaskCard.jsx';

function TaskList({ tasks, onDeleteTask, onToggleTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty">
        <h3 className="empty__title">No care tasks yet</h3>
        <p className="empty__text">
          Add reminders for appointments, food, medicine, grooming, or anything
          else your pet needs.
        </p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onDeleteTask={onDeleteTask}
          onToggleTask={onToggleTask}
        />
      ))}
    </div>
  );
}

export default TaskList;
