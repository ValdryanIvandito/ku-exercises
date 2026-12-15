import { useNavigate, Link, Outlet } from "@tanstack/react-router";
import { signOut } from "firebase/auth";
import { auth } from "@/utils/firebase/firebaseInit";

export const Navbar = () => {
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
    <>
      <nav className="flex gap-2 border border-white p-2 text-blue-800">
        <Link to="/students" className="hover:text-yellow-400">
          Students
        </Link>
        <Link to="/courses" className="hover:text-yellow-400">
          Courses
        </Link>
        <Link to="/schedule" className="hover:text-yellow-400">
          Schedule
        </Link>
        <Link to="/live-sessions" className="hover:text-yellow-400">
          Live Sessions
        </Link>
        <Link to="/assignments" className="hover:text-yellow-400">
          Assignments
        </Link>
        <Link to="/mentors" className="hover:text-yellow-400">
          Mentors
        </Link>
        <Link to="/organizations" className="hover:text-yellow-400">
          Organizations
        </Link>
        <Link to="/settings" className="hover:text-yellow-400">
          Settings
        </Link>
        <button className="hover:text-yellow-400" onClick={handleLogout}>
          Logout
        </button>
      </nav>
      <Outlet />
    </>
  );
};
