import React from "react";
import { Toggle } from "radix-ui";
import IconPanelCollapse from "@/assets/images/icon-panel-collapse.svg";
import IconPanelExpand from "@/assets/images/icon-panel-expand.svg";

interface ToggleSideBarProps {
  pressed: boolean;
  onPressedChange: React.Dispatch<React.SetStateAction<boolean>>;
}

const ToggleSideBar = ({ pressed, onPressedChange }: ToggleSideBarProps) => {
  return (
    <Toggle.Root
      className="bg-color-bg-canvas border-color-bdr-default hover:bg-color-bg-surface-raised absolute right-0 z-1 mt-5.25 hidden h-7 w-7 translate-x-1/2 cursor-pointer items-center justify-center rounded-sm border md:flex"
      pressed={pressed}
      onPressedChange={onPressedChange}
    >
      <img
        src={pressed ? IconPanelCollapse : IconPanelExpand}
        alt={pressed ? "Panel Collapse Icon" : "Panel Expand Icon"}
      />
    </Toggle.Root>
  );
};

export default ToggleSideBar;
