import { useDispatch, useSelector } from "react-redux";
import { Outlet, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import type { RootState } from "../app/store";
import { Music, LogOut } from "lucide-react";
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
    <div
      className="min-h-screen bg-gradient-to-br from-[#1e0a3c] via-[#1a1040] to-[#0d1b4b]"
      dir="rtl"
    >
      {/* Top Navbar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="bg-purple-500/20 p-2 rounded-xl">
            <Music className="w-5 h-5 text-purple-300" />
          </div>
          <span className="text-white font-black text-lg">EduMusic</span>
        </div>

        <div className="flex items-center gap-3">
          {user && (
            <span className="text-purple-200 text-sm font-medium hidden sm:block">
              שלום, {user.fullName ?? "תלמיד"} 👋
            </span>
          )}
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="text-purple-300 hover:text-white hover:bg-white/10 gap-2"
          >
            <LogOut className="w-4 h-4" />
            יציאה
          </Button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}