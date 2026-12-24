import { useState } from "react";
import { Tabs } from "radix-ui";
import { useDebouncedValue } from "@/hooks/useDebounced";
import { useStudentsList } from "@/hooks/students/useStudentsList";
import { useOrganizationsList } from "@/hooks/organizations/useOrganizationsList";

import Button from "@/components/Button";
import ControlBar from "./components/ControlBar";
import StudentsTable from "./components/StudentsTable";
import PaginationBar from "@/components/PaginationBar";

import IconPlus from "@/assets/images/icon-plus.svg";
import IconChevronRight from "@/assets/images/icon-chevron-right.svg";
import AvatarDefault from "@/assets/images/avatar-default.svg";

import type { Direction, Sort } from "@/types/services/kodingUp/Students";

const TITLE = "Students";
const DESC = "Track student progress and update student profiles";

const Students = () => {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("id");
  const [direction, setDirection] = useState<Direction>("asc");
  const [isEnrolled] = useState(false);
  const [organizationId, setOrganizationId] = useState("");
  const [offset, setOffset] = useState<number>(0);
  const [limit, setLimit] = useState<number>(10);

  const { data: organizationsList } = useOrganizationsList({
    offset: 0,
    limit: 0,
  });

  const debouncedValue = useDebouncedValue(query.trim());

  const { data: studentsList, isPending } = useStudentsList({
    query: debouncedValue,
    sort,
    direction,
    withAttendanceSummary: isEnrolled,
    organizationId,
    offset,
    limit,
  });

  const totalRows = studentsList?.meta?.total ?? 0;

  return (
    <div className="w-full">
      {/* HEADER */}
      <div className="mb-5 flex h-17.5 items-center justify-between px-3 md:px-6">
        <div className="flex items-center gap-1.5">
          <span className="text-body-default text-color-txt-muted">
            Students
          </span>
          <span>
            <img src={IconChevronRight} alt="Right Chevron Icon" />
          </span>
          <span className="text-body-default text-color-txt-primary">
            Enrolled
          </span>
        </div>

        <div>
          <img src={AvatarDefault} alt="Avatar Image" />
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="px-3 pb-3 md:px-6 md:pb-6">
        {/* TITLE BAR */}
        <div className="mb-7.5 flex items-center justify-between">
          <div>
            <h1 className="text-title-lg text-color-txt-primary mb-0 md:mb-2">
              {TITLE}
            </h1>
            <p className="text-body-default text-color-txt-muted hidden lg:block">
              {DESC}
            </p>
          </div>

          <Button
            className="flex items-center justify-center gap-1.5 md:hidden"
            size={"sm"}
          >
            <img src={IconPlus} alt="Plus Icon" />
            <span className="text-body-sm-md">Add Student</span>
          </Button>

          <Button className="hidden items-center justify-center gap-1.5 md:flex">
            <img src={IconPlus} alt="Plus Icon" />
            <span className="text-body-sm-md">Invite Student</span>
          </Button>
        </div>

        <div>
          <Tabs.Root className="flex flex-col" defaultValue="tab1">
            {/* TAB BAR */}
            <Tabs.List
              className="border-color-bdr-default mb-10 flex gap-8 border-b"
              aria-label="Manage your account"
            >
              <Tabs.Trigger
                className="text-color-txt-muted text-body-default data-[state=active]:text-color-txt-link data-[state=active]:border-color-bdr-focus cursor-pointer py-2.5 data-[state=active]:border-b"
                value="tab1"
              >
                Enrolled
              </Tabs.Trigger>
              <Tabs.Trigger
                className="text-color-txt-muted text-body-default data-[state=active]:text-color-txt-link data-[state=active]:border-color-bdr-focus cursor-pointer py-2.5 data-[state=active]:border-b"
                value="tab2"
              >
                Pending
              </Tabs.Trigger>
            </Tabs.List>

            {/* ENROLLED */}
            <Tabs.Content
              className="border-color-bdr-default flex h-214 flex-col rounded-lg border-x"
              value="tab1"
            >
              {/* CONTROL BAR */}
              <ControlBar
                tableName={TITLE}
                totalRows={totalRows}
                searchPlaceholder="Search by name or email"
                onSearch={(value) => {
                  setQuery(value);
                  setOffset(0);
                }}
                selectorValue={organizationId}
                selectorOptions={[
                  { id: "", name: "All Organization" },
                  ...(organizationsList?.data ?? []),
                ]}
                onSelectChange={(value) => {
                  setOrganizationId(value);
                  setOffset(0);
                }}
              />

              {/* STUDENTS LIST TABLE */}
              <StudentsTable
                studentsList={studentsList}
                onClickStudentId={() => {
                  setSort("id");
                  setDirection(direction === "asc" ? "desc" : "asc");
                }}
                onClickStudentName={() => {
                  setSort("name");
                  setDirection(direction === "asc" ? "desc" : "asc");
                }}
                onClickViewProfile={(id) =>
                  console.log("View Student with ID: ", id)
                }
                onClickUpdateStatus={(id) =>
                  console.log("Update Student with ID: ", id)
                }
              />

              {/* PAGINATION BAR */}
              <PaginationBar
                rowPerPageOptions={[10, 20, 25, 30, 40, 50]}
                offset={offset}
                limit={limit}
                totalRows={totalRows}
                disabled={isPending}
                onOffsetChange={setOffset}
                onLimitChange={(value) => {
                  setLimit(value);
                  setOffset(0);
                }}
              />
            </Tabs.Content>

            {/* PENDING */}
            <Tabs.Content className="h-278" value="tab2">
              TABLE-2
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </div>
    </div>
  );
};

export default Students;
