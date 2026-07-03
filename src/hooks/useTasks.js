import { useState, useEffect } from "react";
import {
  collection,
  query,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../services/firebaseConfig";
import { useAuth } from "../context/AuthContext";

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const { currentUser } = useAuth();

  useEffect(() => {
    if (!currentUser) {
      console.log("No hay usuario autenticado");
      return;
    }

    console.log("Usuario autenticado:", currentUser.uid);

    const tasksRef = collection(db, `users/${currentUser.uid}/tasks`);
    const q = query(tasksRef);

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const tasksData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        console.log("Tareas obtenidas:", tasksData);

        setTasks(tasksData);
      },
      (error) => {
        console.error("Error leyendo Firestore:", error);
      }
    );

    return () => unsubscribe();
  }, [currentUser]);

  const addTask = async (task) => {
    try {
      console.log("===============");
      console.log("Entró a addTask");
      console.log("Usuario:", currentUser);

      if (!currentUser) {
        console.error("No existe un usuario autenticado");
        return;
      }

      const tasksRef = collection(db, `users/${currentUser.uid}/tasks`);

      console.log("Ruta:", `users/${currentUser.uid}/tasks`);
      console.log("Datos:", task);

      await addDoc(tasksRef, {
        ...task,
        createdAt: new Date(),
      });

      console.log("✅ Tarea creada correctamente");
    } catch (error) {
      console.error("❌ Error al crear la tarea:", error);
    }
  };

  const updateTask = async (taskId, updatedData) => {
    try {
      const taskRef = doc(db, `users/${currentUser.uid}/tasks`, taskId);
      await updateDoc(taskRef, updatedData);
    } catch (error) {
      console.error("Error actualizando tarea:", error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const taskRef = doc(db, `users/${currentUser.uid}/tasks`, taskId);
      await deleteDoc(taskRef);
    } catch (error) {
      console.error("Error eliminando tarea:", error);
    }
  };

  return {
    tasks,
    addTask,
    updateTask,
    deleteTask,
  };
};