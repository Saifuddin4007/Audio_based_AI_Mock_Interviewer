import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const username = user?.email.split("@")[0];

  const handleHome = () => {
    navigate("/welcome", { replace: true });
  };

  const handleSessions = () => {
    navigate("/sessions");
  };

  const handleLogout = async () => {
    try{
       await logout();
    }finally{
      navigate("/", { replace: true });
    } 
  };

  return (
    <nav className="mx-auto mb-10 flex w-full max-w-2xl items-center justify-between rounded-full bg-[#111111] p-2.5 shadow-2xl shadow-black/30 ring-1 ring-white/10">
      {/* Left: user icon + name */}
      <div className="flex min-w-0 items-center gap-3">
        <div
          title={username}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-xl font-extrabold uppercase text-[#111111]"
        >
          {username?.charAt(0)}
        </div>
        <span className="hidden max-w-[120px] truncate text-base font-medium text-white sm:block">
          {username}
        </span>
      </div>

      {/* Center: links */}
      <div className="flex items-center gap-2 sm:gap-6">
        <button
          type="button"
          onClick={handleHome}
          className="cursor-pointer rounded-full px-3 py-2 text-base font-medium text-white/80 transition hover:bg-white/10 hover:text-white sm:px-4"
        >
          Home
        </button>
        <button
          type="button"
          onClick={handleSessions}
          className="cursor-pointer rounded-full px-3 py-2 text-base font-medium text-white/80 transition hover:bg-white/10 hover:text-white sm:px-4"
        >
          Sessions
        </button>
      </div>

      {/* Right: logout pill */}
      <button
        type="button"
        onClick={handleLogout}
        className="cursor-pointer rounded-full bg-white px-6 py-3 text-base font-semibold text-[#111111] transition hover:scale-105 hover:bg-gray-100 sm:px-10"
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;