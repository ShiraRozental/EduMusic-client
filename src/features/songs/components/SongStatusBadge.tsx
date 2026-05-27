import { useGetSongStatusQuery } from "../songsApi";
import type { SongStatus } from "../../../types/song.types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Props {
  songId: number;
  initialStatus: SongStatus;
}

const statusConfig: Record<SongStatus, { label: string; className: string }> = {
  Pending: {
    label: "ממתין",
    className: "bg-gray-100 text-gray-600 hover:bg-gray-100",
  },
  ExtractingLyrics: {
    label: "מחלץ מילים",
    className: "bg-blue-100 text-blue-700 hover:bg-blue-100",
  },
  Classifying: {
    label: "מסווג...",
    className: "bg-amber-100 text-amber-700 hover:bg-amber-100",
  },
  Ready: {
    label: "מוכן ✓",
    className: "bg-green-100 text-green-700 hover:bg-green-100",
  },
  Failed: {
    label: "נכשל",
    className: "bg-red-100 text-red-700 hover:bg-red-100",
  },
};

const DONE: SongStatus[] = ["Ready", "Failed"];

export function SongStatusBadge({ songId, initialStatus }: Props) {
  const isDone = DONE.includes(initialStatus);

  const { data } = useGetSongStatusQuery(songId, {
    pollingInterval: isDone ? 0 : 3000,
    skip: isDone,
  });

  const status: SongStatus = data?.status ?? initialStatus;
  const { label, className } = statusConfig[status];

  return <Badge className={cn("font-medium", className)}>{label}</Badge>;
}
