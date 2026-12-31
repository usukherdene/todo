"use client";

import { TaskFilters, TaskForm, TaskHeader, TaskList } from "@/components";
import { useState } from "react";
import { FilterType } from "@/types";
import { createNewTask, deleteATask, getAllTasks, updateTask } from "./actions";

export default async function Home() {
  const tasks = await getAllTasks();

  const [filter, setFilter] = useState<FilterType>("All");

  const createTask = async (title: string) => {
    await createNewTask(title);
  };

  const deleteTask = async (id: string) => {
    await deleteATask(id);
  };

  const toggleTask = async (id: string, completed: boolean) => {
    await updateTask(id, !completed);
  };

  const visibleTasks = tasks.filter((task: { completed: boolean; }) => filter === "All" || (filter === "Active" ? !task.completed : task.completed));

  return (
    <main className="w-full px-4 pt-25">
      <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl pt-2">
        <TaskHeader />
        <TaskForm onCreateTask={createTask} />
        <TaskFilters filter={filter} onFilter={setFilter} tasks={visibleTasks} />
        <TaskList tasks={visibleTasks} hasTasks={tasks.length > 0} onDelete={deleteTask} onToggle={toggleTask} />
      </div>
    </main>
  );
}
