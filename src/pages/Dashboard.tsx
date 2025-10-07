import { useEffect, useState } from "react";
import { api, setAuth } from "../api";

type Task = { _id: string; title: string; status: string };

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setAuth(localStorage.getItem("token"));
    loadTasks();
  }, []);

  async function loadTasks() {
    setLoading(true);
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
    } finally {
      setLoading(false);
    }
  }

  async function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const { data } = await api.post("/tasks", { title });
    setTasks(prev => [data, ...prev]);
    setTitle("");
  }

  async function toggleTaskStatus(task: Task) {
    const newStatus = task.status === "Completada" ? "Pendiente" : "Completada";
    const { data } = await api.put(`/tasks/${task._id}`, { status: newStatus });
    setTasks(prev => prev.map(t => t._id === task._id ? data : t));
  }

  function startEdit(task: Task) {
    setEditingId(task._id);
    setEditingTitle(task.title);
  }

  async function saveEdit(task: Task) {
    if (!editingTitle.trim()) return;
    const { data } = await api.put(`/tasks/${task._id}`, { title: editingTitle });
    setTasks(prev => prev.map(t => t._id === task._id ? data : t));
    setEditingId(null);
  }

  async function deleteTask(id: string) {
    await api.delete(`/tasks/${id}`);
    setTasks(prev => prev.filter(t => t._id !== id));
  }

  function logout() {
    const confirmed = window.confirm("¿Seguro que quieres cerrar sesión?");
    if (!confirmed) return;
    localStorage.removeItem("token");
    setAuth(null);
    window.location.href = "/";
  }

  return (
    <div className="wrap">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
        <button className="btn danger" onClick={logout}>Cerrar sesión</button>
      </div>

      <form className="add" onSubmit={addTask}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Nueva tarea"
        />
        <button className="btn">Agregar</button>
      </form>

      {loading ? (
        <p>Cargando tareas...</p>
      ) : tasks.length === 0 ? (
        <p className="empty">No hay tareas aún</p>
      ) : (
        <ul className="list">
          {tasks.map(task => (
            <li key={task._id} className={`item ${task.status === "Completada" ? "done" : ""}`}>
              {editingId === task._id ? (
                <input
                  className="edit"
                  value={editingTitle}
                  onChange={e => setEditingTitle(e.target.value)}
                  onBlur={() => saveEdit(task)}
                  onKeyDown={e => e.key === "Enter" && saveEdit(task)}
                  autoFocus
                />
              ) : (
                <span
                  className="title"
                  style={{ textDecoration: task.status === "Completada" ? "line-through" : "" }}
                  onDoubleClick={() => startEdit(task)}
                  onClick={() => toggleTaskStatus(task)}
                >
                  {task.title}
                </span>
              )}

              <div className="actions">
                <button className="status-btn" onClick={() => toggleTaskStatus(task)}>
                  {task.status}
                </button>
                {editingId !== task._id && (
                  <button className="icon" onClick={() => startEdit(task)}>Editar</button>
                )}
                <button className="icon danger" onClick={() => deleteTask(task._id)}>Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
