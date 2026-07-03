import { useTasks } from "../hooks/useTasks";
import Swal from "sweetalert2";
import { TaskCard } from "../components/common/TaskCard";
import { ReportExport } from "../components/tasks/ReportExport";
import "../App.css";
import { TaskForm } from "../components/tasks/TaskForm";
import { logout } from "../services/authService";

export const Dashboard = () => {
  const { tasks, addTask, deleteTask } = useTasks();

  const handleCreateTask = async (newTask) => {
    await addTask(newTask);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteTask(id);
      }
    });
  };

  const handleLogout = () => {
    Swal.fire({
      title: "¿Cerrar sesión?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, salir",
    }).then((result) => {
      if (result.isConfirmed) {
        logout();
      }
    });
  };

  return (
    <div className="dashboard">
      <div className="glass-container">
        <h1>Mis Tareas</h1>

        <div className="logout-bar">
          <button onClick={handleLogout} className="logout-btn">
            Cerrar sesión
          </button>
        </div>

        <TaskForm onCreate={handleCreateTask} />

        <ReportExport />

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty-state">
              No hay tareas todavía. Crea la primera arriba.
            </p>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;