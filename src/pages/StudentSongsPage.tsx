import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../app/store";
import {
  useGetAllCategoriesQuery,
  useSearchSongsQuery,
} from "../features/songs/songsApi";
import { SongSearchBar } from "../features/songs/components/SongSearchBar";
import { AudioPlayer } from "@/components/AudioPlayer";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import type { SongSearchResultDto } from "../types/song.types";
import { Play, Pause } from "lucide-react";

const CATEGORY_GRADIENTS = [
  "from-pink-500 to-rose-500",
  "from-violet-500 to-purple-600",
  "from-blue-500 to-cyan-500",
  "from-emerald-400 to-teal-500",
  "from-orange-400 to-amber-500",
  "from-fuchsia-500 to-pink-500",
  "from-sky-400 to-blue-500",
  "from-indigo-500 to-violet-500",
];

const CATEGORY_EMOJIS = ["🎵", "🎸", "🎹", "🎺", "🎻", "🥁", "🎤", "🎶"];

export function StudentSongsPage() {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  const filters = useSelector((state: RootState) => state.songs.filters);

  const [playingSong, setPlayingSong] = useState<SongSearchResultDto | null>(null);

  const { data: categories = [], isLoading: catLoading } =
    useGetAllCategoriesQuery();
  const { data: songs = [], isLoading: songsLoading } =
    useSearchSongsQuery(filters);

  if (catLoading || songsLoading) return <LoadingSpinner fullPage />;

  const isSearching = !!(filters.title || filters.artist || filters.tagId);
  const topCategories = categories.filter((c) => c.parentCategoryID === null);

  const getAllCategoryIds = (categoryId: number): number[] => {
    const children = categories.filter(
      (c) => c.parentCategoryID === categoryId
    );
    return [
      categoryId,
      ...children.flatMap((c) => getAllCategoryIds(c.categoryID)),
    ];
  };

  const getSongCount = (categoryId: number) => {
    const allIds = getAllCategoryIds(categoryId);
    return songs.filter(
      (s) => s.categoryID && allIds.includes(s.categoryID)
    ).length;
  };

  return (
    <>
      <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col gap-8" dir="rtl">
        {/* כותרת */}
        {!isSearching && (
          <div className="text-center flex flex-col gap-2">
            <h1 className="text-5xl sm:text-6xl font-black text-white">
              שלום, {user?.fullName ?? "תלמיד"} 🎵
            </h1>
            <p className="text-purple-300 text-lg">
              בחר קטגוריה ותתחיל להאזין!
            </p>
          </div>
        )}

        {/* חיפוש */}
        <SongSearchBar />

        {/* תוצאות חיפוש */}
        {isSearching ? (
          <div className="flex flex-col gap-3">
            <p className="text-purple-300 text-sm">
              נמצאו {songs.length} תוצאות
            </p>
            {songs.length === 0 ? (
              <p className="text-center text-purple-300 py-8">לא נמצאו שירים</p>
            ) : (
              songs.map((song) => {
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
                    <button
                      onClick={() => setPlayingSong(isPlaying ? null : song)}
                      className="shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-500/40 transition-all hover:scale-110 active:scale-95"
                    >
                      {isPlaying ? (
                        <Pause className="w-6 h-6 text-white fill-white" />
                      ) : (
                        <Play className="w-6 h-6 text-white fill-white mr-[-2px]" />
                      )}
                    </button>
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
        ) : (
          /* גריד קטגוריות */
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {topCategories.map((category, index) => {
              const gradient =
                CATEGORY_GRADIENTS[index % CATEGORY_GRADIENTS.length];
              const emoji = CATEGORY_EMOJIS[index % CATEGORY_EMOJIS.length];
              const count = getSongCount(category.categoryID);

              return (
                <button
                  key={category.categoryID}
                  onClick={() =>
                    navigate(`/songs/category/${category.categoryID}`)
                  }
                  className={`
                    bg-gradient-to-br ${gradient}
                    rounded-3xl p-6 text-right
                    shadow-xl hover:shadow-2xl hover:scale-105
                    transition-all duration-200
                    flex flex-col justify-between gap-3
                    min-h-[140px]
                  `}
                >
                  <span className="text-4xl">{emoji}</span>
                  <div>
                    <p className="text-white font-black text-xl leading-tight">
                      {category.categoryName}
                    </p>
                    <p className="text-white/70 text-sm mt-1">{count} שירים</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* AudioPlayer גלובלי */}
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