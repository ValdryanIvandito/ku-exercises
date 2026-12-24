import { Select } from "radix-ui";
import IconChevronDown from "@/assets/images/icon-chevron-down.svg";
import { cn } from "@/utils/ui/cn";

export type Option = {
  id: string;
  name: string;
};

interface SelectorProps {
  options: Option[];
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
}

const ALL_VALUE = "__all__";

const Selector = ({
  options,
  value,
  onValueChange,
  className,
  placeholder,
  disabled,
}: SelectorProps) => (
  <Select.Root
    value={value === undefined ? undefined : value === "" ? ALL_VALUE : value}
    onValueChange={(selected) =>
      onValueChange?.(selected === ALL_VALUE ? "" : selected)
    }
    disabled={disabled}
  >
    <Select.Trigger
      className={cn(
        "border-color-bdr-default flex h-8.5 w-full md:w-42 items-center justify-between gap-1.5 rounded-sm border px-3 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <div className="text-caption-md md:text-body-default text-color-txt-primary w-43.5 text-left">
        <Select.Value placeholder={placeholder} />
      </div>

      <Select.Icon>
        <img src={IconChevronDown} />
      </Select.Icon>
    </Select.Trigger>

    <Select.Portal>
      <Select.Content
        className="border-color-bdr-default bg-color-bg-canvas w-(--radix-select-trigger-width) overflow-hidden rounded-sm border"
        position="popper"
        side="bottom"
        avoidCollisions={false}
        sideOffset={3}
      >
        <Select.ScrollUpButton className="flex h-6 cursor-pointer items-center justify-end">
          <img src={IconChevronDown} className="rotate-180" />
        </Select.ScrollUpButton>

        <Select.Viewport className="flex max-h-40 flex-col gap-1 overflow-y-auto py-1">
          {options.map((option) => (
            <Select.Item
              className="text-caption-md md:text-body-default text-color-txt-primary data-highlighted:bg-color-bg-surface-hover py-2"
              key={option.id === "" ? ALL_VALUE : option.id}
              value={option.id === "" ? ALL_VALUE : option.id}
            >
              <div className="ml-3">
                <Select.ItemText>{option.name}</Select.ItemText>
              </div>
            </Select.Item>
          ))}
        </Select.Viewport>

        <Select.ScrollDownButton className="flex h-6 cursor-pointer items-center justify-end">
          <img src={IconChevronDown} />
        </Select.ScrollDownButton>
      </Select.Content>
    </Select.Portal>
  </Select.Root>
);

export default Selector;
