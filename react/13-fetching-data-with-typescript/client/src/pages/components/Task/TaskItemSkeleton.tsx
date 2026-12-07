import CheckboxSkeleton from "@/components/CheckboxSkeleton";

interface TaskItemSkeletonProp {
  iterate: number;
}

const TaskItemSkeleton = ({ iterate }: TaskItemSkeletonProp) => {
  return Array.from({ length: iterate }).map((_, i) => (
    <div
      className="mb-2.5 flex items-center gap-3 rounded-lg border border-gray-100 p-4.5 leading-none"
      key={i}
    >
      <CheckboxSkeleton />
      <span className="h-3 w-26 animate-pulse rounded-sm bg-gray-100"></span>
    </div>
  ));
};

export default TaskItemSkeleton;
