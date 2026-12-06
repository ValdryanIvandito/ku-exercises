import { cn } from "@/utils/ui";
import {
  textColor,
  bgColor,
  type ColorVariant,
} from "@/pages/components/WidgetStatsBar/WidgetStatsColorVariants";
import type { ReactNode } from "react";

interface WidgetStatsProps {
  icon: ReactNode;
  label: string;
  value: number;
  color: ColorVariant;
}

const WidgetStats = ({ icon, label, value, color }: WidgetStatsProps) => {
  return (
    <div
      className={cn(
        "w-full rounded-xl p-3 font-semibold",
        textColor[color],
        bgColor[color],
      )}
    >
      {icon}
      <div className="flex items-end justify-between">
        <span className="text-sm">{label}</span>
        <span className="text-[40px] leading-10">{value}</span>
      </div>
    </div>
  );
};

export default WidgetStats;
