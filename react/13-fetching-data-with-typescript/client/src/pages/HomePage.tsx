import { useState } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";

import WidgetStatsBar from "./components/WidgetStatsBar";
import InputControl from "./components/InputControl";
import SegmentedControl from "@/components/SegmentedControl";
import TaskList from "./components/Task/TaskList";

import { HttpService } from "@/services/http";
import { StatusEnum } from "@/types/Status";

import type { Status } from "@/types/Status";
import type { Segment } from "@/types/Segment";
import type { NewTaskObject, EditedTaskObject } from "@/types/Task";

const STATUS_SEGMENTS: Segment[] = [
  { value: StatusEnum.ALL, label: "All" },
  { value: StatusEnum.ACTIVE, label: "Active" },
  { value: StatusEnum.COMPLETED, label: "Completed" },
];

const HomePage = () => {
  const [selectedStatus, setSelectedStatus] = useState<Status>(StatusEnum.ALL);
  const [newTask, setNewTask] = useState("");

  const queryClient = useQueryClient();

  const { data: taskList, isPending } = useQuery({
    queryKey: ["tasks"],
    queryFn: () => HttpService.listTask(),
  });

  const createTaskMutation = useMutation({
    mutationFn: ({ id, name, isActive }: NewTaskObject) => {
      return HttpService.createTask(id, name, isActive);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      setNewTask("");
    },
  });

  const editTaskMutation = useMutation({
    mutationFn: ({ id, name, isActive }: EditedTaskObject) => {
      return HttpService.editedTask(id, name, isActive);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },

    onError: (err) => {
      console.error(err);
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (id: number) => {
      return HttpService.deleteTask(id);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },

    onError: (err) => {
      console.error(err);
    },
  });

  const totalTask = taskList?.data ? taskList.data.length : 0;

  const totalActiveTask = taskList?.data
    ? taskList.data.filter((task) => task.isActive).length
    : 0;

  const totalCompletedTask = taskList?.data
    ? taskList.data.filter((task) => !task.isActive).length
    : 0;

  const handleEditTask = ({ id, name, isActive }: EditedTaskObject) => {
    editTaskMutation.mutate({ id, name, isActive });
  };

  const handleDeleteTask = (id: number) => {
    deleteTaskMutation.mutate(id);
  };

  const handleSelectStatus = (segment: Segment) => {
    setSelectedStatus(segment.value);
  };

  const handleAddNewTask = () => {
    if (!newTask) return;

    const id = Date.now();
    const name = newTask;
    const isActive = true;

    createTaskMutation.mutate({ id, name, isActive });
  };

  const handleInputNewTask = (value: string) => {
    setNewTask(value);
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
            onInputTask={handleInputNewTask}
            onAddTask={handleAddNewTask}
          />
        </section>

        <section className="px-2 pb-2">
          <div className="rounded-t-2xl border border-gray-100 bg-white p-3">
            <SegmentedControl
              segments={STATUS_SEGMENTS}
              value={selectedStatus}
              onSelectSegment={handleSelectStatus}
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
