import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  useGetAllCategoriesQuery,
  useSearchSongsQuery,
} from "../features/songs/songsApi";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { AudioPlayer } from "@/components/AudioPlayer";
import type { SongSearchResultDto } from "../types/song.types";
import { ChevronRight, Play, Pause } from "lucide-react";

export function StudentCategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const [playingSong, setPlayingSong] = useState<SongSearchResultDto | null>(
    null
  );

  const { data: categories = [] } = useGetAllCategoriesQuery();
  const { data: songs = [], isLoading } = useSearchSongsQuery({});

  const category = categories.find(
    (c) => c.categoryID === Number(categoryId)
  );

  // כל IDs של הקטגוריה כולל ילדים
  const getAllCategoryIds = (catId: number): number[] => {
    const children = categories.filter((c) => c.parentCategoryID === catId);
    return [catId, ...children.flatMap((c) => getAllCategoryIds(c.categoryID))];
  };

  const allIds = categoryId ? getAllCategoryIds(Number(categoryId)) : [];
  const categorySongs = songs.filter(
    (s) => s.categoryID && allIds.includes(s.categoryID)
  );

  if (isLoading) return <LoadingSpinner fullPage />;

  return (
    <>
      <div
        className="max-w-2xl mx-auto px-6 py-10 flex flex-col gap-6"
        dir="rtl"
      >
        {/* חזרה + כותרת */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/songs")}
            className="flex items-center gap-1 text-purple-300 hover:text-white transition-colors text-sm"
          >
            <ChevronRight className="w-4 h-4" />
            חזרה
          </button>
          <h1 className="text-2xl font-black text-white">
            {category?.categoryName}
          </h1>
        </div>

        {/* רשימת שירים */}
        <div className="flex flex-col gap-3">
          {categorySongs.length === 0 ? (
            <p className="text-purple-300 text-center py-12">
              אין שירים בקטגוריה זו עדיין
            </p>
          ) : (
            categorySongs.map((song) => {
              const isPlaying = playingSong?.songID === song.songID;
              return (
                <div
                  key={song.songID}
                  className={`flex items-center gap-4 rounded-2xl px-5 py-4 transition-colors ${
                    isPlaying
                      ? "bg-white/20 ring-2 ring-purple-400/50"
                      : "bg-white/10 hover:bg-white/15"
                  }`}
                >
                  {/* כפתור Play – הכי גדול ומשמעותי */}
                  <button
                    onClick={() =>
                      setPlayingSong(isPlaying ? null : song)
                    }
                    className="shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/40 transition-all hover:scale-110 active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6 text-white fill-white" />
                    ) : (
                      <Play className="w-6 h-6 text-white fill-white mr-[-2px]" />
                    )}
                  </button>

                  {/* פרטי שיר – פחות בולטים */}
                  <div className="min-w-0">
                    <p className="text-white font-semibold truncate text-base">
                      {song.title}
                    </p>
                    {song.artist && (
                      <p className="text-purple-300 text-sm truncate">
                        {song.artist}
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* AudioPlayer */}
      {playingSong && (
        <AudioPlayer
          songTitle={playingSong.title}
          artist={playingSong.artist ?? undefined}
          audioUrl={`http://localhost:5148/${playingSong.filePath}`}
          onClose={() => setPlayingSong(null)}
        />
      )}
    </>
  );
}