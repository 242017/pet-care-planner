function formatDate(date) {
  if (!date) {
    return 'No due date';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${date}T00:00:00`));
}

function TaskCard({ task, onDeleteTask, onToggleTask }) {
  return (
    <article className={`task-card ${task.completed ? 'task-card_done' : ''}`}>
      <div className="task-card__top">
        <div>
          <p className="task-card__category">{task.category}</p>
          <h3 className="task-card__title">{task.title}</h3>
        </div>
        <span className={`pill pill_${task.priority.toLowerCase()}`}>{task.priority}</span>
      </div>

      <div className="task-card__meta">
        <span>{formatDate(task.dueDate)}</span>
        <span>{task.completed ? 'Completed' : 'Pending'}</span>
      </div>

      {task.notes && <p className="task-card__notes">{task.notes}</p>}

      <div className="task-card__actions">
        <button className="task-card__button" type="button" onClick={() => onToggleTask(task.id)}>
          {task.completed ? 'Mark pending' : 'Mark done'}
        </button>
        <button className="task-card__delete" type="button" onClick={() => onDeleteTask(task.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
