import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import PetForm from './components/PetForm.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import Stats from './components/Stats.jsx';

const STORAGE_KEY = 'pet-care-planner:data';
const FILTERS = ['All', 'Vet', 'Food', 'Grooming', 'Medicine', 'Other'];

function getStoredData() {
  const storedData = localStorage.getItem(STORAGE_KEY);

  if (!storedData) {
    return {
      pet: {
        name: 'Milo',
        type: 'Dog',
        age: '3',
      },
      tasks: [],
    };
  }

  try {
    return JSON.parse(storedData);
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return {
      pet: {
        name: '',
        type: '',
        age: '',
      },
      tasks: [],
    };
  }
}

function App() {
  const [data, setData] = useState(getStoredData);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  function handleSavePet(nextPet) {
    setData((currentData) => ({
      ...currentData,
      pet: nextPet,
    }));
  }

  function handleAddTask(taskData) {
    const newTask = {
      ...taskData,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setData((currentData) => ({
      ...currentData,
      tasks: [newTask, ...currentData.tasks],
    }));
  }

  function handleToggleTask(taskId) {
    setData((currentData) => ({
      ...currentData,
      tasks: currentData.tasks.map((task) => (
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )),
    }));
  }

  function handleDeleteTask(taskId) {
    setData((currentData) => ({
      ...currentData,
      tasks: currentData.tasks.filter((task) => task.id !== taskId),
    }));
  }

  const filteredTasks = useMemo(() => {
    if (activeFilter === 'All') {
      return data.tasks;
    }

    return data.tasks.filter((task) => task.category === activeFilter);
  }, [activeFilter, data.tasks]);

  return (
    <div className="page">
      <Header />
      <main className="main">
        <section className="hero">
          <div className="hero__content">
            <p className="hero__eyebrow">Personal care dashboard</p>
            <h1 className="hero__title">Keep every pet care task in one calm place.</h1>
            <p className="hero__text">
              Track appointments, medicine, grooming, food routines, and notes
              without losing important details between busy days.
            </p>
          </div>
          <Stats tasks={data.tasks} />
        </section>

        <section className="workspace">
          <div className="forms">
            <PetForm pet={data.pet} onSavePet={handleSavePet} />
            <TaskForm onAddTask={handleAddTask} />
          </div>

          <section className="tasks-panel" id="tasks">
            <div className="tasks-panel__header">
              <div>
                <p className="section-label">
                  {data.pet.name ? `${data.pet.name}'s plan` : 'Care plan'}
                </p>
                <h2 className="section-title">Care tasks</h2>
              </div>

              <label className="filter" htmlFor="task-filter">
                <span className="filter__label">Category</span>
                <select
                  className="filter__select"
                  id="task-filter"
                  value={activeFilter}
                  onChange={(event) => setActiveFilter(event.target.value)}
                >
                  {FILTERS.map((filter) => (
                    <option key={filter} value={filter}>{filter}</option>
                  ))}
                </select>
              </label>
            </div>

            <TaskList
              tasks={filteredTasks}
              onDeleteTask={handleDeleteTask}
              onToggleTask={handleToggleTask}
            />
          </section>
        </section>
      </main>
    </div>
  );
}

export default App;
