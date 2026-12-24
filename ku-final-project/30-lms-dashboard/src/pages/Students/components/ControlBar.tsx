import SearchBar from "@/components/SearchBar";
import Selector, { type Option } from "@/components/Selector";

interface ControlBarProps {
  tableName: string;
  totalRows: number;
  searchPlaceholder: string;
  onSearch: (value: string) => void;
  selectorValue: string;
  selectorOptions: Option[];
  onSelectChange: (value: string) => void;
}

const ControlBar = ({
  tableName,
  totalRows,
  searchPlaceholder,
  onSearch,
  onSelectChange,
  selectorValue,
  selectorOptions,
}: ControlBarProps) => {
  return (
    <div className="border-color-bdr-default flex w-full items-center justify-between rounded-t-lg border-y p-3 md:p-5">
      <span className="text-body-default text-color-txt-primary hidden md:inline-block">
        {tableName} ({totalRows})
      </span>

      <div className="w-full md:flex md:w-auto md:items-center md:justify-center md:gap-2.5">
        <SearchBar
          className="mb-3 md:mb-0 md:flex"
          placeholder={searchPlaceholder}
          onSearch={onSearch}
        />

        <Selector
          value={selectorValue}
          onValueChange={onSelectChange}
          options={selectorOptions}
        />

        <div className="text-body-default text-color-txt-primary mt-6 px-2 md:hidden">
          {tableName} ({totalRows})
        </div>
      </div>
    </div>
  );
};

export default ControlBar;
