"use client";

import { useState } from "react";
import { TaskFilters } from "./TaskFilters";
import { TaskForm } from "./TaskForm";
import { TaskHeader } from "./TaskHeader";
import { TaskList } from "./TaskList";
import { createNewTask, deleteATask, updateTask } from "@/app/actions";
import { FilterType, Task } from "@/types";

type Props = {
  tasks: Task[];
};

export const TaskControl = ({ tasks }: Props) => {
  const [filtering, setFiltering] = useState<FilterType>("All");

  const createTask = async (title: string) => {
    await createNewTask(title);
  };

  const deleteTask = async (id: string) => {
    await deleteATask(id);
  };

  const toggleTask = async (id: string, completed: boolean) => {
    await updateTask(id, !completed);
  };

  console.log(tasks);

  const visibleTasks = tasks.filter(
    (task) =>
      filtering === "All" ||
      (filtering === "Active" ? !task.completed : task.completed)
  );

  return (
    <main className="w-full px-4 pt-25">
      <div className="w-full max-w-2xl mx-auto bg-white rounded-3xl pt-2">
        <TaskHeader />
        <TaskForm onCreateTask={createTask} />
        <TaskFilters
          filter={filtering}
          onFilter={setFiltering}
          tasks={visibleTasks}
        />
        <TaskList
          tasks={visibleTasks}
          hasTasks={tasks.length > 0}
          onDelete={deleteTask}
          onToggle={toggleTask}
        />
      </div>
    </main>
  );
};