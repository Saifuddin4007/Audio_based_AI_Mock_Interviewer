import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


interface SidebarProp{
  sessionId: string;
}

/* ---------- small presentational helpers ---------- */

const Icon = ({ d }: { d: string }) => (
  <svg
    className="h-[22px] w-[22px] shrink-0"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.6}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

const ICONS = {
  qa: "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z",
  feedback:
    "M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z",
  sessions: "M12 6v6l4 2m6-2a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
  home: "m2.25 12 8.954-8.955a1.126 1.126 0 0 1 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
  logout:
    "M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9",
  left: "M15.75 19.5 8.25 12l7.5-7.5",
  right: "m8.25 4.5 7.5 7.5-7.5 7.5",
};

interface NavItemProps {
  icon: string;
  label: string;
  collapsed: boolean;
  onClick: () => void;
  danger?: boolean;
}

const NavItem = ({ icon, label, collapsed, onClick, danger }: NavItemProps) => (
  <button
    type="button"
    onClick={onClick}
    title={collapsed ? label : undefined}
    className={`group flex items-center rounded-2xl border border-transparent text-[15px] font-medium
      transition-all duration-200 cursor-pointer
      ${collapsed ? "h-12 w-12 justify-center" : "w-full gap-3 px-4 py-3"}
      ${
        danger
          ? "text-zinc-400 hover:border-red-400/20 hover:bg-red-500/10 hover:text-red-300"
          : "text-zinc-400 hover:border-white/10 hover:bg-[#2b2226] hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
      }`}
  >
    <span
      className={`transition-colors ${
        danger ? "group-hover:text-red-300" : "group-hover:text-pink-400"
      }`}
    >
      <Icon d={icon} />
    </span>
    {!collapsed && <span className="truncate">{label}</span>}
  </button>
);

const SectionLabel = ({ text, collapsed }: { text: string; collapsed: boolean }) =>
  collapsed ? (
    <div className="mx-auto my-3 h-px w-8 bg-white/10" />
  ) : (
    <p className="mb-1 mt-5 px-4 text-[13px] font-medium tracking-wide text-zinc-500 first:mt-0">
      {text}
    </p>
  );


const Sidebar = ({sessionId}: SidebarProp) => {
   const [collapsed, setCollapsed] = useState<boolean>(false);
 
  const navigate= useNavigate();

  const { user, logout }= useAuth();

  const handleStartAgain= async ()=>{
    navigate("/welcome", { replace: true });
  }

  const handleLogout= async ()=>{
    try{
      await logout();
    }finally{
      navigate("/", { replace: true });
    }
  }

  const username = user?.email.split("@")[0];


  return (
    <aside
      className={`flex flex-col rounded-[28px] border border-white/5 bg-[#17130f] p-4 text-white
        shadow-2xl shadow-black/30 transition-all duration-300
        ${collapsed ? "w-[76px] items-center" : "w-full"}`}
    >
      {/* Header */}
      <div
        className={`flex ${
          collapsed ? "flex-col items-center gap-4" : "items-center justify-between"
        } mb-4`}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-400 to-fuchsia-600 text-lg font-bold uppercase shadow-lg shadow-pink-500/20">
            {username?.charAt(0)}
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-lg font-bold leading-tight">{username}</p>
              <p className="text-xs text-zinc-500">Interview Result</p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 text-zinc-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <span className="h-4 w-4 [&>svg]:h-4 [&>svg]:w-4">
            <Icon d={collapsed ? ICONS.right : ICONS.left} />
          </span>
        </button>
      </div>

      {/* Navigation */}
      <nav className={`flex flex-col ${collapsed ? "items-center gap-1" : "gap-1"}`}>
        <SectionLabel text="Review" collapsed={false} />
        {collapsed && <div className="mx-auto mb-2 h-px w-8 bg-white/10" />}
        <NavItem
          icon={ICONS.qa}
          label="All Q&As"
          collapsed={collapsed}
          onClick={() => navigate(`/questions/${sessionId}`)}
        />
        <NavItem
          icon={ICONS.feedback}
          label="Feedback"
          collapsed={collapsed}
          onClick={() => navigate(`/feedback/${sessionId}`)}
        />

        <SectionLabel text="Navigate" collapsed={collapsed} />
        <NavItem
          icon={ICONS.sessions}
          label="Your Sessions"
          collapsed={collapsed}
          onClick={() => navigate(`/sessions`)}
        />
        <NavItem
          icon={ICONS.home}
          label="Back to Welcome"
          collapsed={collapsed}
          onClick={handleStartAgain}
        />

        <SectionLabel text="Account" collapsed={collapsed} />
        <NavItem
          icon={ICONS.logout}
          label="Logout"
          collapsed={collapsed}
          onClick={handleLogout}
          danger
        />
      </nav>
    </aside>
  );
};

export default Sidebar;
