import { useState } from "react";
import { cn } from "@/utils/ui";

import ButtonIcon from "@/components/ButtonIcon";
import iconSquarePen from "@/assets/images/icon-square-pen.svg";
import iconTrash from "@/assets/images/icon-trash.svg";
import iconConfirm from "@/assets/images/icon-confirm.svg";
import iconCancel from "@/assets/images/icon-cancel.svg";

import type { TaskObject, EditedTaskObject } from "@/types/Task";
import type { ChangeEvent } from "react";

interface TaskItemProps {
  task: TaskObject;
  isPending: boolean;
  onEdit: (editedTask: EditedTaskObject) => void;
  onDelete: (selectedTaskId: number) => void;
}

const TaskItem = ({ task, onEdit, onDelete }: TaskItemProps) => {
  const [toggleView, setToggleView] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);
  const [editedTaskName, setEditedTaskName] = useState(task.name);

  const clearState = () => {
    setToggleView(false);
    setIsEdit(false);
    setIsDelete(false);
  };

  const handleConfirmAction = () => {
    if (isEdit) {
      const editedTask = {
        id: task.id,
        name: editedTaskName,
        isActive: task.isActive,
      };

      onEdit(editedTask);
      clearState();
    } else if (isDelete) {
      onDelete(task.id);
      clearState();
    }
  };

  const handleCancelAction = () => {
    clearState();
  };

  const handleTriggerDeleteTask = () => {
    setToggleView(true);
    setIsDelete(true);
  };

  const handleTriggerEditTask = () => {
    setToggleView(true);
    setIsEdit(true);
    setEditedTaskName(task.name);
  };

  const handleChangeTaskName = (event: ChangeEvent<HTMLInputElement>) => {
    setEditedTaskName(event.target.value);
  };

  const handleCheckTask = () => {
    const checkedTask = {
      id: task.id,
      name: task.name,
      isActive: !task.isActive,
    };
    onEdit(checkedTask);
  };

  return (
    <div
      className={cn(
        "mb-2.5 flex items-center justify-between gap-3 rounded-lg border border-gray-100 p-4.5 leading-none",
        !task.isActive && "bg-surface-muted",
      )}
    >
      <div className="flex w-full items-center gap-3">
        <div
          className={cn(
            "h-5 w-5 cursor-pointer rounded-md",
            task.isActive
              ? "border border-gray-300"
              : "border-accent-blue border bg-[url('./assets/images/icon-checkbox-checked.svg')] bg-center bg-no-repeat",
          )}
          onClick={handleCheckTask}
        ></div>
        {toggleView && isEdit ? (
          <input
            className="border-accent-blue rounded-lg border px-2 py-1"
            type="text"
            value={editedTaskName}
            onChange={handleChangeTaskName}
          />
        ) : (
          <p className={cn(!task.isActive && "line-through")}>{task.name}</p>
        )}
      </div>

      <div className="flex items-center justify-center gap-1">
        {toggleView ? (
          <>
            <ButtonIcon
              icon={iconConfirm}
              iconDesc="Icon Confirm"
              onClick={handleConfirmAction}
            />
            <ButtonIcon
              icon={iconCancel}
              iconDesc="Icon Cancel"
              onClick={handleCancelAction}
            />
          </>
        ) : (
          <>
            <ButtonIcon
              icon={iconSquarePen}
              iconDesc="Icon Square Pen"
              onClick={handleTriggerEditTask}
            />
            <ButtonIcon
              icon={iconTrash}
              iconDesc="Icon Trash"
              onClick={handleTriggerDeleteTask}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
