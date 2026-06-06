import { useState } from 'react';

const INITIAL_FORM = {
  title: '',
  category: 'Vet',
  dueDate: '',
  priority: 'Medium',
  notes: '',
};

function TaskForm({ onAddTask }) {
  const [formData, setFormData] = useState(INITIAL_FORM);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    onAddTask({
      title: formData.title.trim(),
      category: formData.category,
      dueDate: formData.dueDate,
      priority: formData.priority,
      notes: formData.notes.trim(),
    });

    setFormData(INITIAL_FORM);
  }

  const isSubmitDisabled = !formData.title.trim();

  return (
    <section className="panel" aria-labelledby="task-title">
      <p className="section-label">New reminder</p>
      <h2 className="section-title" id="task-title">Add care task</h2>

      <form className="task-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Task</span>
          <input
            className="field__control"
            name="title"
            type="text"
            placeholder="Annual vet checkup"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </label>

        <div className="form-grid">
          <label className="field">
            <span className="field__label">Category</span>
            <select
              className="field__control"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Vet">Vet</option>
              <option value="Food">Food</option>
              <option value="Grooming">Grooming</option>
              <option value="Medicine">Medicine</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label className="field">
            <span className="field__label">Due date</span>
            <input
              className="field__control"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={handleChange}
            />
          </label>
        </div>

        <label className="field">
          <span className="field__label">Priority</span>
          <select
            className="field__control"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>

        <label className="field">
          <span className="field__label">Notes</span>
          <textarea
            className="field__control field__textarea"
            name="notes"
            placeholder="Doctor name, dosage, food brand, special instructions..."
            value={formData.notes}
            onChange={handleChange}
          />
        </label>

        <button className="button" type="submit" disabled={isSubmitDisabled}>
          Add task
        </button>
      </form>
    </section>
  );
}

export default TaskForm;
