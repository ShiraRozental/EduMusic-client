import { useEffect } from "react";
import { useGetSongStatusQuery } from "../songsApi";
import { useDispatch } from "react-redux";
import type { SongStatus } from "../../../types/song.types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { apiSlice } from "../../../api/apiSlice";

interface Props {
  songId: number;
  initialStatus: SongStatus;
  onReady?: (categoryName: string | null) => void;
}

const statusConfig: Record<SongStatus, { label: string; className: string; pulse?: boolean }> = {
  Pending: {
    label: "ממתין",
    className: "bg-slate-700 text-slate-300 hover:bg-slate-700",
    pulse: true,
  },
  ExtractingLyrics: {
    label: "מחלץ מילים...",
    className: "bg-blue-500/20 text-blue-400 hover:bg-blue-500/20",
    pulse: true,
  },
  Classifying: {
    label: "מסווג...",
    className: "bg-amber-500/20 text-amber-400 hover:bg-amber-500/20",
    pulse: true,
  },
  Ready: {
    label: "מוכן ✓",
    className: "bg-green-500/20 text-green-400 hover:bg-green-500/20",
  },
  Failed: {
    label: "נכשל ✕",
    className: "bg-red-500/20 text-red-400 hover:bg-red-500/20",
  },
};

const DONE: SongStatus[] = ["Ready", "Failed"];

export function SongStatusBadge({ songId, initialStatus, onReady }: Props) {
  const dispatch = useDispatch();
  const isDone = DONE.includes(initialStatus);

  const { data } = useGetSongStatusQuery(songId, {
    pollingInterval: isDone ? 0 : 3000,
    skip: isDone,
  });

  const status: SongStatus = data?.status ?? initialStatus;
  const { label, className, pulse } = statusConfig[status];

  useEffect(() => {
    if (status === "Ready") {
      // מרענן את רשימת השירים → השיר עובר לקטגוריה שלו אוטומטית
      dispatch(apiSlice.util.invalidateTags(["Songs"]));
      onReady?.(data?.categoryName ?? null);
    }
  }, [status]);

  return (
    <Badge className={cn("font-medium", className, pulse && "animate-pulse")}>
      {label}
    </Badge>
  );
}