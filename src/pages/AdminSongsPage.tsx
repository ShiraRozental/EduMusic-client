import { useState } from "react";
import { useSearchSongsQuery, useGetAllCategoriesQuery } from "../features/songs/songsApi";
import { CategoryAccordion } from "../features/songs/components/CategoryAccordion";
import { AdminSongCard } from "../features/songs/components/AdminSongCard";
import { SongUploadForm } from "../features/songs/components/SongUploadForm";
import { buildTree } from "../features/songs/utils/categoryTree";
import type { SongSearchResultDto } from "../types/song.types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FolderOpen, Plus, Search } from "lucide-react";

export function AdminSongsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);

  const { data: songs = [], isLoading: songsLoading } = useSearchSongsQuery({});
  const { data: categories = [], isLoading: categoriesLoading } = useGetAllCategoriesQuery();

  const isLoading = songsLoading || categoriesLoading;

  // פילטור מקומי לפי חיפוש
  const filteredSongs = searchQuery.trim()
    ? songs.filter(
        (s) =>
          s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.artist?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : songs;

  const songsByCategory = new Map<string, SongSearchResultDto[]>();
  const uncategorized: SongSearchResultDto[] = [];

  filteredSongs.forEach((song) => {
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

  if (isLoading) return <LoadingSpinner fullPage />;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold text-white">שירים לפי קטגוריות</h1>
          <Badge variant="secondary" className="bg-slate-700 text-slate-300">
            {filteredSongs.length} שירים
          </Badge>
        </div>

        {/* כפתור העלאה */}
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
              <SongUploadForm />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Search bar */}
      <div className="relative">
        <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <Input
          placeholder="חיפוש לפי שם שיר או אמן..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pr-9 bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
        />
      </div>

      {/* קטגוריות */}
      <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
        <CategoryAccordion
          nodes={tree}
          songsByCategory={songsByCategory}
          allCategories={categories}
        />
      </div>

      {/* לא מסווג */}
      {uncategorized.length > 0 && (
        <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
          <div className="flex items-center gap-2 mb-3">
            <FolderOpen className="w-4 h-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-400">לא מסווג</span>
            <Badge variant="secondary" className="text-xs px-1.5 py-0 bg-slate-700 text-slate-300">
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