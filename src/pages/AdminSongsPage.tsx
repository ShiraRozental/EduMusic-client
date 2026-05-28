import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import {
  useSearchSongsQuery,
  useGetAllCategoriesQuery,
} from "../features/songs/songsApi";
import { CategoryAccordion } from "../features/songs/components/CategoryAccordion";
import { AdminSongCard } from "../features/songs/components/AdminSongCard";
import { SongUploadForm } from "../features/songs/components/SongUploadForm";
import { SongSearchBar } from "../features/songs/components/SongSearchBar"; // ← הוסיפי
import { buildTree } from "../features/songs/utils/categoryTree";
import type { SongSearchResultDto } from "../types/song.types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FolderOpen, Plus } from "lucide-react";
import { useState } from "react";

export function AdminSongsPage() {
  const [sheetOpen, setSheetOpen] = useState(false);

  // ← פילטרים מה-Redux store
  const filters = useSelector((state: RootState) => state.songs.filters);

  const { data: songs = [], isLoading: songsLoading } =
    useSearchSongsQuery(filters);
  const { data: categories = [], isLoading: categoriesLoading } =
    useGetAllCategoriesQuery();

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

  const isSearching = !!(filters.title || filters.artist || filters.tagId);

  if (isLoading) return <LoadingSpinner fullPage />;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold text-white">
            שירים לפי קטגוריות
          </h1>
          <Badge variant="secondary" className="bg-slate-700 text-slate-300">
            {songs.length} שירים
          </Badge>
        </div>

        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
              <Plus className="w-4 h-4" />
              העלאת שיר
            </Button>
          </SheetTrigger>
          <SheetContent side="left" dir="rtl">
            <SheetHeader>
              <SheetTitle>העלאת שיר חדש</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <SongUploadForm onClose={() => setSheetOpen(false)} />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Search bar – אותו רכיב כמו התלמיד */}
      <SongSearchBar />

      {/* קטגוריות */}
      <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
        <CategoryAccordion
          nodes={tree}
          songsByCategory={songsByCategory}
          allCategories={categories}
          isSearching={isSearching}
        />
      </div>

      {/* לא מסווג */}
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
