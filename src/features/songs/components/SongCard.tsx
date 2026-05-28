import { useState } from "react";
import type { SongSearchResultDto } from "../../../types/song.types";
import { SongStatusBadge } from "./SongStatusBadge";
import { AudioPlayer } from "@/components/AudioPlayer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";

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
  const [showPlayer, setShowPlayer] = useState(false);

  // audioUrl – מניחים שה-DTO יחזיר שדה כזה; אם לא, נתאים
  const audioUrl = `http://localhost:5148/${song.filePath}`;

  return (
    <>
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
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span>⏱ {formatDuration(song.duration)}</span>
              <span>📅 {formatDate(song.uploadDate)}</span>
              {song.categoryName && (
                <Badge variant="outline">{song.categoryName}</Badge>
              )}
            </div>

            {/* כפתור השמעה */}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShowPlayer((p) => !p)}
              className="gap-1.5 text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10"
            >
              {showPlayer ? (
                <>
                  <Pause className="w-4 h-4" /> עצור
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" /> השמע
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {showPlayer && audioUrl && (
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
