import { useDispatch, useSelector } from "react-redux";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import type { RootState } from "../app/store";
import { Music, LogOut, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function StudentLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-slate-950" dir="rtl">
      {/* Sidebar */}
      <aside className="w-56 bg-slate-900 border-l border-slate-800 flex flex-col">
        {/* לוגו */}
        <div className="flex items-center gap-2 px-4 py-5 border-b border-slate-800">
          <div className="bg-indigo-500/10 p-1.5 rounded-lg">
            <Music className="w-4 h-4 text-indigo-400" />
          </div>
          <span className="text-white font-black text-sm">EduMusic</span>
        </div>

        {/* ניווט */}
        <nav className="flex flex-col gap-1 p-3 flex-1">
          <NavLink
            to="/songs"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white font-medium"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Music className="w-4 h-4" />
            ספריית שירים
          </NavLink>

          <NavLink
            to="/songs/search"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-indigo-600 text-white font-medium"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Search className="w-4 h-4" />
            חיפוש שירים
          </NavLink>
        </nav>

        {/* פרופיל + יציאה */}
        <div className="p-3 border-t border-slate-800">
          {user && (
            <p className="text-xs text-slate-500 px-3 mb-2 truncate">
              {user.fullName ?? "תלמיד"}
            </p>
          )}
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full justify-start gap-2 text-slate-400 hover:text-white hover:bg-slate-800 text-sm"
          >
            <LogOut className="w-4 h-4" />
            יציאה
          </Button>
        </div>
      </aside>

      {/* תוכן ראשי */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}