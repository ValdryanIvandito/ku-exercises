import { cn } from "@/utils/ui";

import type { Segment } from "@/types/Segment";
import type { Status } from "@/types/Status";

interface SegmentedControlProps {
  segments: Segment[];
  value: Status;
  onSelectSegment: (segment: Segment) => void;
}

const SegmentedControl = ({
  segments,
  value,
  onSelectSegment,
}: SegmentedControlProps) => {
  return (
    <div className="bg-surface-muted text-placeholder inline-flex w-fit items-center justify-center rounded-lg p-1 text-base font-medium">
      {segments.map((segment) => {
        return (
          <button
            className={cn(
              "rounded-md border-0 px-3.5 py-1.25",
              segment.value === value && "bg-white text-gray-900",
            )}
            type="button"
            aria-pressed={segment.value === value}
            key={segment.value}
            onClick={() => onSelectSegment(segment)}
          >
            {segment.label}
          </button>
        );
      })}
    </div>
  );
};

export default SegmentedControl;
