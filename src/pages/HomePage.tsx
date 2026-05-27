import { useNavigate } from "react-router-dom";
import { Music } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="w-full min-h-screen bg-slate-950 flex items-center justify-center p-4"
      dir="rtl"
    >
      <div className="flex flex-col items-center gap-8 text-center">
        <div className="bg-indigo-500/10 p-4 rounded-full">
          <Music className="w-10 h-10 text-indigo-400" />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-black text-white tracking-tight">
            EduMusic
          </h1>
          <p className="text-slate-400 text-lg">
            מערכת ניהול מוזיקה חינוכית
          </p>
        </div>

        <div className="flex flex-col gap-3 w-full max-w-xs">
          <Button
            onClick={() => navigate("/login/student")}
            className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-2xl shadow-lg shadow-indigo-500/20"
          >
            כניסת תלמיד
          </Button>
          <Button
            onClick={() => navigate("/login/admin")}
            variant="outline"
            className="w-full h-12 border-slate-700 text-slate-300 hover:bg-slate-800 rounded-2xl"
          >
            כניסת מורה
          </Button>
        </div>
      </div>
    </div>
  );
}