import React from "react";
import IconSearch from "@/assets/images/icon-search.svg";
import { cn } from "@/utils/ui/cn";

interface SearchBarProps {
  className?: string;
  placeholder: string;
  onSearch: (value: string) => void;
}

const SearchBar = ({ className, placeholder, onSearch }: SearchBarProps) => {
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(event.target.value);
  };

  return (
    <div
      className={cn(
        "border-color-bdr-default text-caption-md lg:text-body-default flex h-8.5 w-full md:w-68 items-center gap-1.5 rounded-sm border px-3",
        className,
      )}
    >
      <img src={IconSearch} alt="Search Icon" width={16} height={16} />
      <input
        className="placeholder:text-color-txt-muted outline-0"
        type="text"
        placeholder={placeholder}
        onChange={handleSearch}
      />
    </div>
  );
};

export default SearchBar;
