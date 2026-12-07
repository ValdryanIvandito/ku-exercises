import { useState } from "react";
import { taskHooks } from "@/hooks/tasks";

import WidgetStatsBar from "./components/WidgetStatsBar";
import InputControl from "./components/InputControl";
import SegmentedControl from "@/components/SegmentedControl";
import TaskList from "./components/Task/TaskList";

import { StatusEnum } from "@/types/Status";
import type { Status } from "@/types/Status";
import type { Segment } from "@/types/Segment";
import type { EditedTaskObject } from "@/types/Task";

const QUERY_KEY = "taskList";

const STATUS_SEGMENTS: Segment[] = [
  { value: StatusEnum.ALL, label: "All" },
  { value: StatusEnum.ACTIVE, label: "Active" },
  { value: StatusEnum.COMPLETED, label: "Completed" },
];

const HomePage = () => {
  const [selectedStatus, setSelectedStatus] = useState<Status>(StatusEnum.ALL);
  const [newTask, setNewTask] = useState("");

  const {
    taskList,
    isPending,
    totalTask,
    totalActiveTask,
    totalCompletedTask,
  } = taskHooks.useTaskList(QUERY_KEY);

  const { deleteTask } = taskHooks.useDeleteTask(QUERY_KEY);
  const { editTask } = taskHooks.useEditTask(QUERY_KEY);
  const { addTask, isPending: isPendingAddTask } =
    taskHooks.useAddTask(QUERY_KEY);

  const handleDeleteTask = (id: number) => {
    deleteTask(id);
  };

  const handleEditTask = (editedTaskObj: EditedTaskObject) => {
    editTask(editedTaskObj);
  };

  const handleCreateTask = () => {
    if (!newTask) return;

    const newTaskObj = {
      id: Date.now(),
      name: newTask,
      isActive: true,
    };

    const successCallback = {
      onSuccess: () => setNewTask(""),
    };

    addTask(newTaskObj, successCallback);
  };

  return (
    <div className="flex min-h-svh items-center justify-center">
      <div className="w-125 rounded-3xl border-2 border-white">
        <section className="px-4.5 pt-4.5 pb-2.5">
          <WidgetStatsBar
            isPending={isPending}
            numOfTask={totalTask}
            numOfActive={totalActiveTask}
            numOfCompleted={totalCompletedTask}
          />
        </section>

        <section className="px-4.5 py-3">
          <InputControl
            value={newTask}
            isPending={isPendingAddTask}
            onInputTask={(value: string) => setNewTask(value)}
            onAddTask={handleCreateTask}
          />
        </section>

        <section className="px-2 pb-2">
          <div className="rounded-t-2xl border border-gray-100 bg-white p-3">
            <SegmentedControl
              segments={STATUS_SEGMENTS}
              value={selectedStatus}
              onSelectSegment={(segment: Segment) =>
                setSelectedStatus(segment.value)
              }
            />
          </div>
          <div className="h-89.75 overflow-y-auto rounded-b-2xl border-x border-b border-gray-100 bg-white p-3">
            <TaskList
              status={selectedStatus}
              data={taskList}
              isPending={isPending}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
