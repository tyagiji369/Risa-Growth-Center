
import { useState } from "react";

type Task = {
  id: number;
  title: string;
  owner: string;
  dueDate: string;
  priority: "High" | "Medium" | "Low";
  status: "To Do" | "In Progress" | "Completed";
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Contact 20 Delhi college societies",
    owner: "Partnerships Team",
    dueDate: "2026-12-02",
    priority: "High",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Launch student referral campaign",
    owner: "Growth Team",
    dueDate: "2026-12-04",
    priority: "High",
    status: "To Do",
  },
  {
    id: 3,
    title: "Prepare campus ambassador kit",
    owner: "Community Team",
    dueDate: "2026-12-06",
    priority: "Medium",
    status: "To Do",
  },
  {
    id: 4,
    title: "Review organic search performance",
    owner: "Growth Team",
    dueDate: "2026-12-08",
    priority: "Medium",
    status: "Completed",
  },
];

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("risa-growth-tasks");
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [title, setTitle] = useState("");
  const [owner, setOwner] = useState("Growth Team");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("Medium");

  function updateTasks(updated: Task[]) {
    setTasks(updated);
    localStorage.setItem("risa-growth-tasks", JSON.stringify(updated));
  }

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !dueDate) return;

    updateTasks([
      ...tasks,
      {
        id: Date.now(),
        title: title.trim(),
        owner,
        dueDate,
        priority,
        status: "To Do",
      },
    ]);

    setTitle("");
    setDueDate("");
    setPriority("Medium");
  }

  function changeStatus(id: number, status: Task["status"]) {
    updateTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  }

  function deleteTask(id: number) {
    updateTasks(tasks.filter((task) => task.id !== id));
  }

  const completed = tasks.filter(t => t.status === "Completed").length;
  const inProgress = tasks.filter(t => t.status === "In Progress").length;
  const pending = tasks.filter(t => t.status === "To Do").length;

  return (
    <div className="tasks-page">
      <div className="page-heading">
        <div>
          <h2>Task Management</h2>
          <p>Assign, track and manage growth team activities.</p>
        </div>
      </div>

      <div className="stats">
        <div className="card">
          <h4>Total Tasks</h4>
          <h2>{tasks.length}</h2>
        </div>
        <div className="card">
          <h4>To Do</h4>
          <h2>{pending}</h2>
        </div>
        <div className="card">
          <h4>In Progress</h4>
          <h2>{inProgress}</h2>
        </div>
        <div className="card">
          <h4>Completed</h4>
          <h2>{completed}</h2>
        </div>
      </div>

      <div className="card">
        <h3>Create New Task</h3>
        <form onSubmit={addTask} className="task-form">
          <input
            placeholder="Enter task title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
          <input
            placeholder="Owner / Team"
            value={owner}
            onChange={e => setOwner(e.target.value)}
            required
          />
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            required
          />
          <select
            value={priority}
            onChange={e => setPriority(e.target.value as Task["priority"])}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <button type="submit">+ Add Task</button>
        </form>
      </div>

      <div className="card">
        <h3>Team Tasks</h3>
        {tasks.length === 0 ? (
          <p>No tasks yet. Create your first task above.</p>
        ) : (
          <div className="task-list">
            {tasks.map(task => (
              <div className="task-item" key={task.id}>
                <div>
                  <h4>{task.title}</h4>
                  <p>{task.owner} · Due: {task.dueDate}</p>
                  <small>Priority: {task.priority}</small>
                </div>

                <select
                  value={task.status}
                  onChange={e =>
                    changeStatus(task.id, e.target.value as Task["status"])
                  }
                >
                  <option>To Do</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>

                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
