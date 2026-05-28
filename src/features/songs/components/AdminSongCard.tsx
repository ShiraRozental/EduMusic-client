import { useState } from "react";
import { useUpdateSongCategoryMutation } from "../songsApi";
import type { CategoryDto } from "../../../types/category.types";
import type { SongSearchResultDto } from "../../../types/song.types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Music, Loader2, Pencil, X, Play, Pause } from "lucide-react";
import { toast } from "sonner";
import { AudioPlayer } from "@/components/AudioPlayer";

interface AdminSongCardProps {
  song: SongSearchResultDto;
  allCategories: CategoryDto[];
}

export function AdminSongCard({ song, allCategories }: AdminSongCardProps) {
  const [updateCategory, { isLoading }] = useUpdateSongCategoryMutation();
  const [isEditing, setIsEditing] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [selectedValue, setSelectedValue] = useState(
    song.categoryID?.toString() ?? ""
  );

  const audioUrl = `http://localhost:5148/${song.filePath}`;

  const leafCategories = allCategories.filter(
    (c) => !allCategories.some((other) => other.parentCategoryID === c.categoryID)
  );

  const handleCategoryChange = async (value: string) => {
    setSelectedValue(value);
    try {
      await updateCategory({ songId: song.songID, categoryId: Number(value) }).unwrap();
      toast.success("הקטגוריה עודכנה בהצלחה!");
    } catch {
      toast.error("שגיאה בעדכון הקטגוריה");
    }
    setIsEditing(false);
  };

  return (
    <>
      <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors">
        {/* שם שיר */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="bg-indigo-500/10 p-1.5 rounded-md shrink-0">
            <Music className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-white font-medium truncate">{song.title}</p>
            {song.artist && (
              <p className="text-xs text-slate-400 truncate">{song.artist}</p>
            )}
          </div>
        </div>

        {/* צד ימין */}
        <div className="flex items-center gap-2 shrink-0 mr-4">
          {/* כפתור השמעה */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10"
            onClick={() => setShowPlayer((p) => !p)}
          >
            {showPlayer ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </Button>

          {/* עריכת קטגוריה */}
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
          ) : isEditing ? (
            <>
              <Select value={selectedValue} onValueChange={handleCategoryChange}>
                <SelectTrigger className="w-44 h-8 text-xs bg-slate-700 border-slate-600 text-slate-200">
                  <SelectValue placeholder="בחר קטגוריה" />
                </SelectTrigger>
                <SelectContent>
                  {leafCategories.map((c) => (
                    <SelectItem key={c.categoryID} value={c.categoryID.toString()}>
                      {c.categoryName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-slate-400 hover:text-white"
                onClick={() => setIsEditing(false)}
              >
                <X className="w-3.5 h-3.5" />
              </Button>
            </>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-indigo-400"
              onClick={() => setIsEditing(true)}
            >
              <Pencil className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>
      </div>

      {showPlayer && (
        <AudioPlayer
          songTitle={song.title}
          artist={song.artist ?? undefined}
          audioUrl={audioUrl}
          onClose={() => setShowPlayer(false)}
        />
      )}
    </>
  );
}