import { CSVLink } from "react-csv";
import { useTasks } from "../../hooks/useTasks";

export const ReportExport = () => {
  const { tasks } = useTasks();

  const reportData = tasks.map((task) => ({
    ID: task.id,
    Título: task.title,
    Descripción: task.description,
    Estado: task.status,
    "Tiempo (min)": task.timeSpent,
    "Fecha de creación": task.createdAt?.toDate?.().toLocaleDateString() || "",
  }));

  return (
    <div className="report-export">
      <div className="report-export__info">
        <span className="report-export__icon">⬇</span>
        <div>
          <p className="report-export__title">Reporte de productividad</p>
          <p className="report-export__subtitle">
            {tasks.length > 0
              ? `${tasks.length} tarea${tasks.length === 1 ? "" : "s"} lista${
                  tasks.length === 1 ? "" : "s"
                } para exportar`
              : "No hay tareas para exportar"}
          </p>
        </div>
      </div>

      {tasks.length > 0 && (
        <CSVLink
          data={reportData}
          filename="reporte-tareas.csv"
          className="report-export__btn"
        >
          Descargar CSV
        </CSVLink>
      )}
    </div>
  );
};