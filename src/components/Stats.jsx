function Stats({ tasks }) {
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const highPriority = tasks.filter((task) => task.priority === 'High' && !task.completed).length;

  return (
    <section className="stats" aria-label="Pet care summary">
      <div className="stats__card stats__card_main">
        <span className="stats__number">{tasks.length}</span>
        <span className="stats__label">Total tasks</span>
      </div>
      <div className="stats__card">
        <span className="stats__number">{pending}</span>
        <span className="stats__label">Pending</span>
      </div>
      <div className="stats__card">
        <span className="stats__number">{completed}</span>
        <span className="stats__label">Completed</span>
      </div>
      <div className="stats__card">
        <span className="stats__number">{highPriority}</span>
        <span className="stats__label">High priority</span>
      </div>
    </section>
  );
}

export default Stats;
