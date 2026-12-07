import { useState, useEffect } from "react";

import WidgetStatsBar from "./components/WidgetStatsBar";
import InputControl from "./components/InputControl";
import SegmentedControl from "@/components/SegmentedControl";
import TaskList from "./components/Task/TaskList";

import { HttpService } from "@/services/http";
import { StatusEnum } from "@/types/Status";

import type { Status } from "@/types/Status";
import type { Segment } from "@/types/Segment";
import type { TaskObject, EditedTaskObject } from "@/types/Task";

const STATUS_SEGMENTS: Segment[] = [
  { value: StatusEnum.ALL, label: "All" },
  { value: StatusEnum.ACTIVE, label: "Active" },
  { value: StatusEnum.COMPLETED, label: "Completed" },
];

const HomePage = () => {
  const [selectedStatus, setSelectedStatus] = useState<Status>(StatusEnum.ALL);
  const [newTask, setNewTask] = useState("");
  const [taskList, setTaskList] = useState<TaskObject[]>([]);
  const [isFetching, setIsFetching] = useState(false);

  const totalTask = taskList.length;
  const totalActiveTask = taskList.filter((task) => task.isActive).length;
  const totalCompletedTask = taskList.filter((task) => !task.isActive).length;

  useEffect(() => {
    (async () => {
      setIsFetching(true);
      const tasks = await HttpService.listTask();
      setTaskList(tasks);
      setIsFetching(false);
    })();
  }, []);

  const handleCheckedTask = (selectedTaskId: number) => {
    const updatedTaskList = taskList.map((task) => {
      const timeStampMilis = Date.now();

      if (task.id === selectedTaskId)
        return { ...task, isActive: !task.isActive, updatedAt: timeStampMilis };

      return task;
    });

    setTaskList(updatedTaskList);
  };

  const handleEditTask = (editedTask: EditedTaskObject) => {
    const updatedTaskList = taskList.map((task) => {
      const timeStampMilis = Date.now();

      if (task.id === editedTask.id)
        return { ...task, name: editedTask.name, updatedAt: timeStampMilis };

      return task;
    });

    setTaskList(updatedTaskList);
  };

  const handleDeleteTask = (selectedTaskId: number) => {
    setTaskList(
      taskList.filter(
        (filteredTasklist) => filteredTasklist.id !== selectedTaskId,
      ),
    );
  };

  const handleSelectStatus = (segment: Segment) => {
    setSelectedStatus(segment.value);
  };

  const handleAddNewTask = () => {
    if (!newTask) return;

    const timeStampMilis = Date.now();

    setTaskList([
      ...taskList,
      {
        id: timeStampMilis,
        name: newTask,
        isActive: true,
        createdAt: timeStampMilis,
        updatedAt: null,
      },
    ]);

    setNewTask("");
  };

  const handleInputNewTask = (value: string) => {
    setNewTask(value);
  };

  return (
    <div className="flex min-h-svh items-center justify-center">
      <div className="w-125 rounded-3xl border-2 border-white">
        <section className="px-4.5 pt-4.5 pb-2.5">
          <WidgetStatsBar
            isFetching={isFetching}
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
              isFetching={isFetching}
              onChecked={handleCheckedTask}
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
