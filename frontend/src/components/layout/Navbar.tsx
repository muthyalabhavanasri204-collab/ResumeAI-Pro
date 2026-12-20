import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  FileText,
  LayoutDashboard,
  LayoutTemplate,
  PencilLine,
  ScanSearch,
  Sparkles,
  History,
  WandSparkles,
  UserRound,
  Settings,
  MessageSquare,
  ShieldCheck,
  Users,
  Menu,
  X,
  ChevronDown,
  LogOut,
  LogIn,
  UserPlus,
} from "lucide-react";

const primaryLinks = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Templates",
    path: "/templates",
    icon: LayoutTemplate,
  },
  {
    name: "Resume Builder",
    path: "/resume-builder",
    icon: PencilLine,
  },
  {
    name: "ATS Checker",
    path: "/ats-checker",
    icon: ScanSearch,
  },
];

const secondaryLinks = [
  {
    name: "AI Resume Assistant",
    path: "/ai-improvement",
    icon: WandSparkles,
  },
  {
    name: "ATS History",
    path: "/ats-history",
    icon: History,
  },
  {
    name: "AI Improvement History",
    path: "/ai-improvement",
    icon: Sparkles,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: UserRound,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
  {
    name: "Feedback",
    path: "/feedback",
    icon: MessageSquare,
  },
];

const Navbar = () => {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const checkAuth = () => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token") ||
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    let admin = false;

    try {
      const storedUser =
        localStorage.getItem("user") ||
        sessionStorage.getItem("user");

      if (storedUser) {
        const user = JSON.parse(storedUser);
        admin = user.role === "admin";
      }
    } catch {
      admin = false;
    }

    setIsLoggedIn(Boolean(token));
    setIsAdmin(Boolean(token) && admin);
  };

  useEffect(() => {
    checkAuth();

    window.addEventListener("storage", checkAuth);
    window.addEventListener("resumeai-auth-changed", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("resumeai-auth-changed", checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("access_token");
    sessionStorage.removeItem("user");

    setIsLoggedIn(false);
    setIsAdmin(false);
    setMobileOpen(false);
    setMoreOpen(false);

    window.dispatchEvent(new Event("resumeai-auth-changed"));

    navigate("/login");
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setMoreOpen(false);
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400"
        : "text-slate-600 hover:bg-slate-100 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl dark:border-slate-700 dark:bg-gray-950/95">
      <div className="mx-auto flex min-h-[76px] max-w-[1600px] items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to={isLoggedIn ? "/dashboard" : "/"}
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
            <FileText size={23} strokeWidth={2.2} />
          </div>

          <div className="leading-tight">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              ResumeAI
              <span className="ml-1 text-blue-600 dark:text-blue-400">
                Pro
              </span>
            </h1>

            <p className="mt-1 text-[9px] font-bold tracking-[2px] text-slate-400">
              SMART CAREER ASSISTANT
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden flex-1 items-center justify-center gap-1 xl:flex">
          {primaryLinks.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={linkClass}
              >
                <Icon size={16} />
                {item.name}
              </NavLink>
            );
          })}

          {/* More Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                moreOpen
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              More
              <ChevronDown
                size={15}
                className={`transition-transform ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setMoreOpen(false)}
                />

                <div className="absolute right-0 top-full z-50 mt-3 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-slate-700 dark:bg-gray-900">
                  {secondaryLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={closeMenus}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                            isActive
                              ? "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400"
                              : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                          }`
                        }
                      >
                        <Icon size={17} />
                        {item.name}
                      </NavLink>
                    );
                  })}

                  {isAdmin && (
                    <>
                      <div className="my-2 border-t border-slate-200 dark:border-slate-700" />

                      <NavLink
                        to="/admin-dashboard"
                        onClick={closeMenus}
                        className={linkClass}
                      >
                        <ShieldCheck size={17} />
                        Admin Dashboard
                      </NavLink>

                      <NavLink
                        to="/admin-users"
                        onClick={closeMenus}
                        className={linkClass}
                      >
                        <Users size={17} />
                        Manage Users
                      </NavLink>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </nav>

        {/* Desktop Authentication */}
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          {isLoggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-red-500/10 dark:hover:text-red-400"
            >
              <LogOut size={16} />
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800 xl:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl dark:border-slate-700 dark:bg-gray-950 xl:hidden">
          <nav className="mx-auto flex max-w-2xl flex-col gap-1">

            {primaryLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMenus}
                  className={linkClass}
                >
                  <Icon size={18} />
                  {item.name}
                </NavLink>
              );
            })}

            <div className="my-2 border-t border-slate-200 dark:border-slate-700" />

            {secondaryLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMenus}
                  className={linkClass}
                >
                  <Icon size={18} />
                  {item.name}
                </NavLink>
              );
            })}

            {isAdmin && (
              <>
                <div className="my-2 border-t border-slate-200 dark:border-slate-700" />

                <NavLink
                  to="/admin-dashboard"
                  onClick={closeMenus}
                  className={linkClass}
                >
                  <ShieldCheck size={18} />
                  Admin Dashboard
                </NavLink>

                <NavLink
                  to="/admin-users"
                  onClick={closeMenus}
                  className={linkClass}
                >
                  <Users size={18} />
                  Manage Users
                </NavLink>
              </>
            )}

            <div className="my-2 border-t border-slate-200 dark:border-slate-700" />

            {isLoggedIn ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:hover:bg-red-500/10"
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/login"
                  onClick={closeMenus}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-white"
                >
                  <LogIn size={17} />
                  Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenus}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white"
                >
                  <UserPlus size={17} />
                  Register
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;