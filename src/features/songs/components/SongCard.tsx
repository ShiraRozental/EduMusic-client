import type { SongSearchResultDto } from "../../../types/song.types";
import { SongStatusBadge } from "./SongStatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Props {
  song: SongSearchResultDto;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("he-IL");
}

export function SongCard({ song }: Props) {
  return (
    <Card className="w-full hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-base">{song.title}</CardTitle>
          <SongStatusBadge songId={song.songID} initialStatus={song.status} />
        </div>
        {song.artist && (
          <p className="text-sm text-muted-foreground">{song.artist}</p>
        )}
      </CardHeader>

      <CardContent className="flex flex-col gap-2">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span>⏱ {formatDuration(song.duration)}</span>
          <span>📅 {formatDate(song.uploadDate)}</span>
          {song.categoryName && (
            <Badge variant="outline">{song.categoryName}</Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
