import WidgetStatsSkeleton from "@/components/WidgetStats/WidgetStatsSkeleton";
import WidgetStats from "@/components/WidgetStats/WidgetStats";
import {
  IconClipboardList,
  IconLayoutList,
  IconSquareCheck,
} from "@/components/Icon";

interface WidgetStatsBarProps {
  isFetching: boolean;
  numOfTask: number;
  numOfActive: number;
  numOfCompleted: number;
}

const WidgetStatsBar = ({
  isFetching,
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

  const skeletonForegroundColor = rootStyles.getPropertyValue(
    "--color-skeleton-foreground",
  );

  const iconClipboardList = (
    <IconClipboardList
      color={isFetching ? skeletonForegroundColor : purpleForegroundColor}
    />
  );
  const iconLayoutList = (
    <IconLayoutList
      color={isFetching ? skeletonForegroundColor : blueForegroundColor}
    />
  );
  const iconSquareCheck = (
    <IconSquareCheck
      color={isFetching ? skeletonForegroundColor : greenForegroundColor}
    />
  );

  return (
    <>
      <h1 className="mb-4.5 text-2xl font-semibold">Todolist</h1>
      <div className="flex items-center justify-center gap-1.5">
        {isFetching ? (
          <>
            <WidgetStatsSkeleton icon={iconClipboardList} />
            <WidgetStatsSkeleton icon={iconLayoutList} />
            <WidgetStatsSkeleton icon={iconSquareCheck} />
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
    </>
  );
};

export default WidgetStatsBar;
