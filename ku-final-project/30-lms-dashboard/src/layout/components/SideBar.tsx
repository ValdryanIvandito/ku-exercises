import { useState } from "react";
import { Link } from "@tanstack/react-router";
import ToggleSideBar from "./ToggleSideBar";

import {
  IconStudents,
  IconCourses,
  IconSchedule,
  IconLiveSessions,
  IconAssignments,
  IconMentors,
  IconOrganizations,
  IconSettings,
} from "@/components/Icon";

import LogoKodingUpFull from "@/assets/images/logo-koding-up-full.svg";
import LogoKodingUp from "@/assets/images/logo-koding-up.svg";
import Divider from "@/assets/images/divider.svg";
import IconLogout from "@/assets/images/icon-logout.svg";

interface SideBarProps {
  role: string;
  handleLogout: () => Promise<void>;
}

type MenuItem = {
  link: string;
  label: string;
  icon: React.ReactNode;
}

const MENU_ITEMS: MenuItem[] = [
  { link: "/students", label: "Students", icon: <IconStudents /> },
  { link: "/courses", label: "Courses", icon: <IconCourses /> },
  { link: "/schedule", label: "Schedule", icon: <IconSchedule /> },
  {
    link: "/live-sessions",
    label: "Live Sessions",
    icon: <IconLiveSessions />,
  },
  { link: "/assignments", label: "Assignments", icon: <IconAssignments /> },
  { link: "/mentors", label: "Mentors", icon: <IconMentors /> },
  {
    link: "/organizations",
    label: "Organizations",
    icon: <IconOrganizations />,
  },
  { link: "/settings", label: "Settings", icon: <IconSettings /> },
];

const SideBar = ({ role, handleLogout }: SideBarProps) => {
  const [isExpand, setIsExpand] = useState(true);

  return (
    <div
      className={
        !isExpand
          ? "border-color-bdr-default relative w-16 border-r"
          : "border-color-bdr-default relative w-16 border-r md:w-48 lg:w-70"
      }
    >
      <ToggleSideBar pressed={isExpand} onPressedChange={setIsExpand} />

      <div
        className={
          !isExpand
            ? "flex h-17.5 items-center justify-center"
            : "flex h-17.5 items-center justify-center md:justify-start md:gap-2 md:pl-6"
        }
      >
        <Link to="/students">
          <img
            className={
              !isExpand ? "cursor-pointer" : "cursor-pointer lg:hidden"
            }
            src={LogoKodingUp}
            alt="KodingUp Logo"
            width={18}
            height={18}
          />

          <img
            className={
              !isExpand
                ? "hidden cursor-pointer"
                : "hidden cursor-pointer lg:block"
            }
            src={LogoKodingUpFull}
            alt="KodingUp Logo Full Version"
            width={129}
            height={27}
          />
        </Link>

        <div
          className={
            !isExpand
              ? "text-body-default hidden"
              : "text-body-default hidden md:block"
          }
        >
          {role}
        </div>
      </div>

      <div
        className={
          !isExpand
            ? "flex flex-col items-center gap-3"
            : "flex flex-col items-center gap-3 pt-5 md:items-start md:pr-5 md:pl-6"
        }
      >
        <div
          className={
            !isExpand
              ? "text-color-txt-muted mb-4 hidden"
              : "text-color-txt-muted mb-4 hidden w-full px-2 pt-2.25 pb-0.5 text-xs leading-4 font-medium md:block"
          }
        >
          MAIN MENU
        </div>

        <div
          className={
            !isExpand
              ? "flex h-6.5 w-4 items-center justify-center"
              : "flex h-6.5 w-4 items-center justify-center md:hidden"
          }
        >
          <img src={Divider} alt="Divider" />
        </div>

        {MENU_ITEMS.map((item) => (
          <Link
            className={
              !isExpand
                ? "hover:bg-color-bg-surface-raised text-body-default flex w-full items-center justify-center gap-2 rounded-md px-2 py-1.5"
                : "hover:bg-color-bg-surface-raised text-body-default flex w-full items-center justify-center gap-2 rounded-md px-2 py-1.5 md:justify-start"
            }
            key={item.link}
            to={item.link}
            activeProps={{
              className: "text-color-txt-link text-body-default-md",
            }}
          >
            {item.icon}
            <div className={!isExpand ? "hidden" : "hidden md:block"}>
              {item.label}
            </div>
          </Link>
        ))}

        <button
          className={
            !isExpand
              ? "hover:bg-color-bg-surface-raised flex items-center justify-center gap-2 rounded-md px-2 py-1.5"
              : "hover:bg-color-bg-surface-raised flex items-center justify-center gap-2 rounded-md px-2 py-1.5 md:justify-start"
          }
          type="button"
          onClick={handleLogout}
        >
          <img src={IconLogout} alt="Logout Icon" className="opacity-60" />
          <div
            className={
              !isExpand ? "hidden" : "text-body-default hidden md:block"
            }
          >
            Logout
          </div>
        </button>
      </div>
    </div>
  );
};

export default SideBar;
