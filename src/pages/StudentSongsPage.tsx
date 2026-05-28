import { SongSearchBar } from "../features/songs/components/SongSearchBar";
import { SongList } from "../features/songs/components/SongList";
import { Music } from "lucide-react";

export function StudentSongsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6" dir="rtl">
      <div className="flex items-center gap-2">
        <Music className="w-5 h-5 text-indigo-400" />
        <h1 className="text-2xl font-semibold text-white">ספריית שירים</h1>
      </div>

      <SongSearchBar />
      <SongList />
    </div>
  );
}