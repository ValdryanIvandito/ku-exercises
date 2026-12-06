import WidgetStats from "@/components/WidgetStats";
import {
  IconClipboardList,
  IconLayoutList,
  IconSquareCheck,
} from "@/components/Icon";

interface WidgetStatsBarProps {
  numOfTask: number;
  numOfActive: number;
  numOfCompleted: number;
}

const WidgetStatsBar = ({
  numOfTask,
  numOfActive,
  numOfCompleted,
}: WidgetStatsBarProps) => {
  const rootStyles = window.getComputedStyle(document.documentElement);

  const purpleForegroundColor = rootStyles.getPropertyValue(
    "--color-purple-foreground",
  );
  const blueForegroundColor = rootStyles.getPropertyValue(
    "--color-blue-foreground",
  );
  const greenForegroundColor = rootStyles.getPropertyValue(
    "--color-green-foreground",
  );

  const iconClipboardList = <IconClipboardList color={purpleForegroundColor} />;
  const iconLayoutList = <IconLayoutList color={blueForegroundColor} />;
  const iconSquareCheck = <IconSquareCheck color={greenForegroundColor} />;

  return (
    <>
      <h1 className="mb-4.5 text-2xl font-semibold">Todolist</h1>
      <div className="flex items-center justify-center gap-1.5">
        <WidgetStats
          icon={iconClipboardList}
          label="Task"
          value={numOfTask}
          color="purple"
        />
        <WidgetStats
          icon={iconLayoutList}
          label="Active"
          value={numOfActive}
          color="blue"
        />
        <WidgetStats
          icon={iconSquareCheck}
          label="Completed"
          value={numOfCompleted}
          color="green"
        />
      </div>
    </>
  );
};

export default WidgetStatsBar;
