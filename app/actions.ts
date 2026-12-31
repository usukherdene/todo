"use server";

import { revalidatePath } from "next/cache";

const api = process.env.API_URL;

if (!api) throw new Error("API_URL is not set.");

export const createNewTask = async (title: string) => {
  const response = await fetch(`${api}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: title }),
  });

  if (!response.ok) throw new Error("Could not create Task.");
  revalidatePath("/");
  return true;
};

export const updateTask = async (id: string, completed: boolean) => {
  const response = await fetch(`${api}/tasks/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  });
  if (!response.ok) throw new Error("Could not update task.");
  revalidatePath("/");
};

export const deleteATask = async (id: string) => {
  const response = await fetch(`${api}/tasks/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Could not delete task.");
  revalidatePath("/");
};

export const getAllTasks = async () => {
  const response = await fetch(`${api}/tasks`);
  const data = await response.json();


  if (!response.ok) throw new Error("Could not get tasks.");

  return data.tasks;
};

