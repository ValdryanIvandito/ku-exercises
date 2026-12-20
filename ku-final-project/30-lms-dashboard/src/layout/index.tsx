import { useNavigate, Outlet } from "@tanstack/react-router";
import { signOut } from "firebase/auth";
import { auth } from "@/utils/firebase/initializeApp";
import SideBar from "./components/SideBar";

interface LayoutProp {
  role: string;
}

export const Layout = ({ role }: LayoutProp) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate({ to: "/login", replace: true });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex min-h-dvh">
      <SideBar role={role} handleLogout={handleLogout} />
      <Outlet />
    </div>
  );
};
