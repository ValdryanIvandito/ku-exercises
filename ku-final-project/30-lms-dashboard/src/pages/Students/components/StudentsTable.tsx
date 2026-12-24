import { DropdownMenu } from "radix-ui";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/Table";

import IconChevronUpDown from "@/assets/images/icon-chevron-up-down.svg";
import IconTransform from "@/assets/images/icon-transform.svg";
import IconUser from "@/assets/images/icon-user.svg";
import IconSquareTrend from "@/assets/images/icon-square-trend.svg";

import type { SuccessResponse } from "@/types/services/kodingUp/HttpResponse";
import type { Students } from "@/types/services/kodingUp/Students";

interface StudentsTableProps {
  studentsList?: SuccessResponse<Students[]>;
  onClickStudentId: () => void;
  onClickStudentName: () => void;
  onClickViewProfile: (studentId: string) => void;
  onClickUpdateStatus: (studentId: string) => void;
}

const StudentsTable = ({
  studentsList,
  onClickStudentId,
  onClickStudentName,
  onClickViewProfile,
  onClickUpdateStatus,
}: StudentsTableProps) => {
  return (
    <div className="scrollbar-dark min-h-0 flex-1 overflow-y-auto **:data-[slot=table-container]:overflow-visible">
      <Table>
        <TableHeader className="[&_th]:bg-color-bg-canvas [&_th]:sticky [&_th]:top-0">
          <TableRow className="border-color-bdr-default border-b">
            <TableHead className="hidden w-[182.96px] px-5 pt-2.5 pb-2.75 md:table-cell">
              <span className="text-body-sm mr-1.5">Student ID</span>
              <button
                className="hover:bg-color-bg-surface-hover cursor-pointer rounded-sm"
                onClick={onClickStudentId}
              >
                <img src={IconChevronUpDown} alt="Chevron Up Down Icon" />
              </button>
            </TableHead>

            <TableHead className="border-color-bdr-default w-164 border border-l pt-2.5 pb-2.75 pl-5 lg:border-x">
              <span className="text-body-sm mr-1.5">
                Student
              </span>
              <button
                className="hover:bg-color-bg-surface-hover cursor-pointer rounded-sm"
                onClick={onClickStudentName}
              >
                <img src={IconChevronUpDown} alt="Chevron Up Down Icon" />
              </button>
            </TableHead>

            <TableHead className="hidden w-49.5 pt-2.5 pb-2.75 pl-5 lg:table-cell">
              <span className="text-body-sm mr-1.5">Organization Name</span>
              <div
                className="inline-block rounded-sm"

                // onClick={() => {
                //   setSort("id");
                //   setDirection(direction === "asc" ? "desc" : "asc");
                // }}
              >
                <img src={IconChevronUpDown} alt="Chevron Up Down Icon" />
              </div>
            </TableHead>

            <TableHead className="w-[73.22px]"></TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {studentsList?.data.map((student) => (
            <TableRow
              className="border-color-bdr-default border-b"
              key={student.id}
            >
              <TableCell className="text-body-default hidden px-5 py-3 md:table-cell">
                {student.code}
              </TableCell>

              <TableCell className="px-5 py-3">
                <div className="flex items-center gap-3 text-body-default-md">
                  <div className="bg-color-bg-surface border-color-bdr-default hidden h-8 w-8 items-center justify-center rounded-full border md:flex">
                    {(!student.firstName || student.firstName === undefined
                      ? ""
                      : student.firstName[0]) +
                      (!student.lastName || student.lastName === undefined
                        ? ""
                        : student.lastName[0])}
                  </div>
                  <div>
                    <div className="mb-px">
                      {student.firstName +
                        " " +
                        (!student.lastName || student.lastName === undefined
                          ? ""
                          : student.lastName)}
                    </div>
                    <div className="text-body-default text-color-txt-muted hidden md:block">
                      {student.email}
                    </div>
                  </div>
                </div>
              </TableCell>

              <TableCell className="text-body-default hidden px-5 py-3 lg:table-cell">
                {student.organization?.name}
              </TableCell>

              <TableCell>
                <div className="flex items-center justify-center">
                  <DropdownMenu.Root>
                    <DropdownMenu.Trigger asChild>
                      <button className="hover:bg-color-bg-surface-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded-sm">
                        <img src={IconTransform} />
                      </button>
                    </DropdownMenu.Trigger>

                    <DropdownMenu.Portal>
                      <DropdownMenu.Content
                        className="border-color-bdr-default bg-color-bg-canvas z-1 flex h-21 w-38 flex-col justify-center rounded-sm border p-2 shadow-sm"
                        sideOffset={5}
                        align="end"
                      >
                        <DropdownMenu.Item
                          className="text-body-default data-highlighted:bg-color-bg-surface-hover flex cursor-pointer items-center gap-2 rounded-sm p-1.5"
                          onSelect={() => onClickViewProfile(student.id)}
                        >
                          <img src={IconUser} alt="User Icon" />
                          <span>View Profile</span>
                        </DropdownMenu.Item>

                        <DropdownMenu.Item
                          className="text-body-default data-highlighted:bg-color-bg-surface-hover flex cursor-pointer items-center gap-2 rounded-sm p-1.5"
                          onSelect={() => onClickUpdateStatus(student.id)}
                        >
                          <img src={IconSquareTrend} alt="Square Trend Icon" />
                          <span>Update Status</span>
                        </DropdownMenu.Item>
                      </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Root>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default StudentsTable;
