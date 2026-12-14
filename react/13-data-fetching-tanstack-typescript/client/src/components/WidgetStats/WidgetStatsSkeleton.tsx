import type { ReactNode } from "react";

interface WidgetStatsSkeletonProp {
  icon: ReactNode;
}

const WidgetStatsSkeleton = ({ icon }: WidgetStatsSkeletonProp) => {
  return (
    <div className={"w-full rounded-xl p-3"}>
      {icon}
      <div className="flex items-end justify-between">
        <span className="h-3 w-8 rounded-sm bg-gray-100 animate-pulse"></span>
        <span className="h-8 w-6.75 rounded-sm bg-gray-100 animate-pulse"></span>
      </div>
    </div>
  );
};

export default WidgetStatsSkeleton;
