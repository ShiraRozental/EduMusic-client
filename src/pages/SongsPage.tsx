import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../app/store";
import { setUploadedSongId } from "../features/songs/songsSlice";
import { SongUploadForm } from "../features/songs/components/SongUploadForm";
import { SongSearchBar } from "../features/songs/components/SongSearchBar";
import { SongList } from "../features/songs/components/SongList";
import { SongStatusBadge } from "../features/songs/components/SongStatusBadge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SongsPage() {
  const dispatch = useDispatch();
  const uploadedSongId = useSelector(
    (state: RootState) => state.songs.uploadedSongId,
  );
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">ספריית שירים</h1>

        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button>+ העלאת שיר</Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>העלאת שיר חדש</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <SongUploadForm />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* סטטוס שיר שהועלה זה עתה */}
      {uploadedSongId && (
        <div className="flex items-center gap-3 p-3 border rounded-lg bg-muted/50 text-sm">
          <span className="text-muted-foreground">סטטוס עיבוד:</span>
          <SongStatusBadge songId={uploadedSongId} initialStatus="Pending" />
          <button
            onClick={() => dispatch(setUploadedSongId(null))}
            className="mr-auto text-muted-foreground hover:text-foreground text-xs"
          >
            הסתר
          </button>
        </div>
      )}

      {/* חיפוש */}
      <SongSearchBar />

      {/* רשימה */}
      <SongList />
    </div>
  );
}
