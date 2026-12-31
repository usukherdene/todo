import { Suspense } from "react";
import { TaskControl } from "@/components/TaskControl";
import { getAllTasks } from "./actions";

async function Tasks() {
  const tasks = await getAllTasks();

  return <TaskControl tasks={tasks} />;
}

export default function Home() {
  return (
    <Suspense fallback={<p>Loading tasks...</p>}>
      <Tasks />
    </Suspense>
  );
}