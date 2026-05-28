import { useState, useRef, useEffect } from "react";
import { Play, Pause, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface Props {
  songTitle: string;
  artist?: string;
  audioUrl: string;
  onClose: () => void;
}

export function AudioPlayer({ songTitle, artist, audioUrl, onClose }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => setDuration(audio.duration);
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
    };
  }, [audioUrl]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value[0];
    setCurrentTime(value[0]);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed bottom-0 right-0 left-0 z-50 bg-slate-900 border-t border-slate-700 px-6 py-3" dir="rtl">
      <audio ref={audioRef} src={audioUrl} />

      <div className="max-w-3xl mx-auto flex items-center gap-4">
        {/* Play/Pause */}
        <Button
          size="icon"
          variant="ghost"
          onClick={togglePlay}
          className="text-white hover:bg-slate-700 shrink-0"
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </Button>

        {/* מידע על השיר */}
        <div className="flex flex-col min-w-0 shrink-0 w-36">
          <span className="text-sm text-white font-medium truncate">{songTitle}</span>
          {artist && <span className="text-xs text-slate-400 truncate">{artist}</span>}
        </div>

        {/* Slider */}
        <div className="flex items-center gap-2 flex-1">
          <span className="text-xs text-slate-400 shrink-0">{formatTime(currentTime)}</span>
          <Slider
            value={[currentTime]}
            max={duration || 1}
            step={1}
            onValueChange={handleSeek}
            className="flex-1"
          />
          <span className="text-xs text-slate-400 shrink-0">{formatTime(duration)}</span>
        </div>

        {/* סגירה */}
        <Button
          size="icon"
          variant="ghost"
          onClick={() => {
            audioRef.current?.pause();
            onClose();
          }}
          className="text-slate-400 hover:text-white hover:bg-slate-700 shrink-0"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}