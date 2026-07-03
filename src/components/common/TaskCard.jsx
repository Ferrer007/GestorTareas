import { useState } from "react";
import { useTasks } from "../../hooks/useTasks";

const STATUS_LABELS = {
  pending: "Pendiente",
  "in-progress": "En progreso",
  completed: "Completada",
};

const STATUS_ICONS = {
  pending: "○",
  "in-progress": "◐",
  completed: "✓",
};

export const TaskCard = ({ task, onDelete }) => {
  const { updateTask } = useTasks();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const handleSave = () => {
    if (!title.trim()) {
      return;
    }

    updateTask(task.id, {
      title: title.trim(),
      description: description.trim(),
    });

    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(task.title);
    setDescription(task.description);
    setIsEditing(false);
  };

  return (
    <div className={`task-card task-card--${task.status}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="edit-input"
          />

          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="edit-input"
          />

          <div className="card-actions">
            <button onClick={handleSave}>Guardar</button>
            <button onClick={handleCancel} className="cancel-btn">
              Cancelar
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="task-title-row">
            <span className="status-badge">{STATUS_ICONS[task.status]}</span>
            <h3>{task.title}</h3>
          </div>

          <p>{task.description}</p>

          <div className="select-wrapper">
            <select
              value={task.status}
              onChange={(e) =>
                updateTask(task.id, {
                  status: e.target.value,
                })
              }
            >
              <option value="pending">{STATUS_LABELS.pending}</option>
              <option value="in-progress">
                {STATUS_LABELS["in-progress"]}
              </option>
              <option value="completed">{STATUS_LABELS.completed}</option>
            </select>
          </div>

          <div className="card-actions">
            <button onClick={() => setIsEditing(true)} className="edit-btn">
              Editar
            </button>
            <button onClick={() => onDelete(task.id)} className="delete-btn">
              Eliminar
            </button>
          </div>
        </>
      )}
    </div>
  );
};