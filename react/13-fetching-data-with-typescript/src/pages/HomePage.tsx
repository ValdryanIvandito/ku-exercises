import { useState } from "react";

import WidgetStatsBar from "./components/WidgetStatsBar/WidgetStatsBar";
import InputControl from "./components/InputControl";
import SegmentedControl from "@/components/SegmentedControl";
import TaskList from "./components/TaskList";

import { StatusEnum } from "@/types/Status";
import type { Status } from "@/types/Status";
import type { TaskObject, EditedTaskObject } from "@/types/Task";
import type { Segment } from "@/types/Segment";

const STATUS_SEGMENTS: Segment[] = [
  { value: StatusEnum.ALL, label: "All" },
  { value: StatusEnum.ACTIVE, label: "Active" },
  { value: StatusEnum.COMPLETED, label: "Completed" },
];

const HomePage = () => {
  const [selectedStatus, setSelectedStatus] = useState<Status>(StatusEnum.ALL);
  const [numOfTask, setNumOfTask] = useState(0);
  const [numOfActive, setNumOfActive] = useState(0);
  const [numOfCompleted, setNumOfCompleted] = useState(0);
  const [newTask, setNewTask] = useState("");
  const [taskList, setTaskList] = useState<TaskObject[]>([]);

  const handleCheckedTask = (selectedTaskId: number) => {
    const updatedTaskList = taskList.map((task) => {
      if (task.id === selectedTaskId) {
        setNumOfActive(task.isActive ? numOfActive - 1 : numOfActive + 1);

        setNumOfCompleted(
          task.isActive ? numOfCompleted + 1 : numOfCompleted - 1,
        );

        return { ...task, isActive: !task.isActive };
      }

      return task;
    });

    setTaskList(updatedTaskList);
  };

  const handleEditTask = (editedTask: EditedTaskObject) => {
    const updatedTaskList = taskList.map((task) => {
      if (task.id === editedTask.id) return { ...task, name: editedTask.name };

      return task;
    });

    setTaskList(updatedTaskList);
  };

  const handleDeleteTask = (selectedTaskId: number) => {
    const task = taskList.find((foundTask) => foundTask.id === selectedTaskId);

    if (!task) return;

    if (task.isActive) {
      setNumOfTask(numOfTask - 1);
      setNumOfActive(numOfActive - 1);
    } else {
      setNumOfTask(numOfTask - 1);
      setNumOfCompleted(numOfCompleted - 1);
    }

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

    setNumOfTask(numOfTask + 1);
    setNumOfActive(numOfActive + 1);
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
            numOfTask={numOfTask}
            numOfActive={numOfActive}
            numOfCompleted={numOfCompleted}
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
