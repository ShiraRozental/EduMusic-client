import { useSelector } from "react-redux";
import { useSearchSongsQuery } from "../songsApi";
import type { RootState } from "../../../app/store";
import { SongCard } from "./SongCard";
import { Skeleton } from "@/components/ui/skeleton";

export function SongList() {
  const filters = useSelector((state: RootState) => state.songs.filters);

  const {
    data: songs = [],
    isLoading,
    isError,
    isFetching,
  } = useSearchSongsQuery(filters);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-28 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-destructive text-center py-8">
        שגיאה בטעינת השירים. נסי לרענן.
      </p>
    );
  }

  if (songs.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-8">
        לא נמצאו שירים.
      </p>
    );
  }

  return (
    <div
      className={`flex flex-col gap-3 ${isFetching ? "opacity-60 transition-opacity" : ""}`}
    >
      {songs.map((song) => (
        <SongCard key={song.songId} song={song} />
      ))}
    </div>
  );
}
