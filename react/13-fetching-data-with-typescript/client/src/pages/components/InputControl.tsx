import { cn } from "@/utils/ui";
import { IconPlus } from "@/components/Icon";
import iconPenLine from "@/assets/images/icon-pen-line.svg";

import type { ChangeEvent, KeyboardEvent } from "react";

interface InputControlProps {
  value: string;
  isPending: boolean;
  onInputTask: (value: string) => void;
  onAddTask: () => void;
}

const InputControl = ({
  value,
  isPending,
  onInputTask,
  onAddTask,
}: InputControlProps) => {
  const rootStyles = window.getComputedStyle(document.documentElement);
  const iconPlusActive = rootStyles.getPropertyValue("--color-gray-200");
  const iconPlusDisable = rootStyles.getPropertyValue("--color-white");

  const handleInputTask = (event: ChangeEvent<HTMLInputElement>) => {
    onInputTask(event.target.value);
  };

  const handleKeyDownAddTask = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") onAddTask();
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex w-full items-center gap-3">
        <img src={iconPenLine} alt="Icon Pen Line" />
        <input
          className="w-full outline-none"
          type="text"
          placeholder="Add a new task..."
          value={value}
          onChange={handleInputTask}
          onKeyDown={handleKeyDownAddTask}
        />
      </div>

      <button
        className={cn(
          "flex items-center justify-center rounded-lg bg-gray-100 px-2.5 py-1.5",
          value ? "bg-ink text-white" : "shadow-soft text-gray-200",
        )}
        type="button"
        disabled={isPending}
        onClick={onAddTask}
      >
        <IconPlus color={!value ? iconPlusActive : iconPlusDisable} />
        Add
      </button>
    </div>
  );
};

export default InputControl;
