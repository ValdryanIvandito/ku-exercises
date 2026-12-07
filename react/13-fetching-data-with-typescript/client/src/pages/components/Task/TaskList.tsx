import TaskItemSkeleton from "./TaskItemSkeleton";
import TaskItem from "./TaskItem";
import TaskEmpty from "./TaskEmpty";
import iconLayoutList from "@/assets/images/icon-layout-list-2.svg";

import { StatusEnum } from "@/types/Status";
import type { Status } from "@/types/Status";
import type { TaskObject, EditedTaskObject } from "@/types/Task";
import type { HttpResponse } from "@/types/Http";

interface TaskListProps {
  status: Status;
  data: HttpResponse<TaskObject> | undefined;
  isPending: boolean;
  onChecked: (selectedTaskId: number) => void;
  onEdit: (editedTask: EditedTaskObject) => void;
  onDelete: (selectedTaskId: number) => void;
}

const TaskList = ({
  status,
  data,
  isPending,
  onChecked,
  onEdit,
  onDelete,
}: TaskListProps) => {
  const handleDeleteTask = (selectedTaskId: number) => {
    onDelete(selectedTaskId);
  };

  const handleEditTask = (editedTask: EditedTaskObject) => {
    onEdit(editedTask);
  };

  const handleCheckTask = (selectedTaskId: number) => {
    onChecked(selectedTaskId);
  };

  let selectedTaskList = data?.data ? data.data : [];
  let emptyTaskTitle = "No tasks yet";
  let emptyTaskDesc =
    "Add your first task above to get started. Stay productive!";

  if (status === StatusEnum.COMPLETED) {
    selectedTaskList = data?.data
      ? data.data.filter((task) => !task.isActive)
      : [];
    emptyTaskTitle = "Completed task not found";
    emptyTaskDesc = "Carry out your tasks, your efforts will yield results!";
  }

  if (status === StatusEnum.ACTIVE) {
    selectedTaskList = data?.data
      ? data.data.filter((task) => task.isActive)
      : [];
  }

  return isPending ? (
    <TaskItemSkeleton iterate={3} />
  ) : selectedTaskList.length === 0 ? (
    <TaskEmpty
      icon={iconLayoutList}
      iconDesc="Icon Layout List"
      title={emptyTaskTitle}
      desc={emptyTaskDesc}
    />
  ) : (
    <>
      {selectedTaskList.map((task) => {
        return (
          <TaskItem
            key={task.id}
            task={task}
            isPending={isPending}
            onChecked={handleCheckTask}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
          />
        );
      })}
    </>
  );
};

export default TaskList;
