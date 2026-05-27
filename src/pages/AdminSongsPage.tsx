import { useSearchSongsQuery, useGetAllCategoriesQuery } from "../features/songs/songsApi";
import { CategoryAccordion } from "../features/songs/components/CategoryAccordion";
import { AdminSongCard } from "../features/songs/components/AdminSongCard";
import { buildTree } from "../features/songs/utils/categoryTree";
import type { SongSearchResultDto } from "../types/song.types";
import { Badge } from "@/components/ui/badge";
import { FolderOpen, Loader2 } from "lucide-react";

export function AdminSongsPage() {
  const { data: songs = [], isLoading: songsLoading } = useSearchSongsQuery({});
  const { data: categories = [], isLoading: categoriesLoading } = useGetAllCategoriesQuery();

  const isLoading = songsLoading || categoriesLoading;

  const songsByCategory = new Map<string, SongSearchResultDto[]>();
  const uncategorized: SongSearchResultDto[] = [];

  songs.forEach((song) => {
    if (!song.categoryName) {
      uncategorized.push(song);
    } else {
      if (!songsByCategory.has(song.categoryName)) {
        songsByCategory.set(song.categoryName, []);
      }
      songsByCategory.get(song.categoryName)!.push(song);
    }
  });

  const tree = buildTree(categories);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6" dir="rtl">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">שירים לפי קטגוריות</h1>
        <Badge variant="secondary" className="bg-slate-700 text-slate-300">
          {songs.length} שירים
        </Badge>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
        <CategoryAccordion
          nodes={tree}
          songsByCategory={songsByCategory}
          allCategories={categories}
        />
      </div>

      {uncategorized.length > 0 && (
        <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
          <div className="flex items-center gap-2 mb-3">
            <FolderOpen className="w-4 h-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-400">לא מסווג</span>
            <Badge
              variant="secondary"
              className="text-xs px-1.5 py-0 bg-slate-700 text-slate-300"
            >
              {uncategorized.length}
            </Badge>
          </div>
          <div className="flex flex-col gap-1.5">
            {uncategorized.map((song) => (
              <AdminSongCard
                key={song.songID}
                song={song}
                allCategories={categories}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}