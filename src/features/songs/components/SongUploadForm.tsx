import { useState } from "react";
import { useDispatch } from "react-redux";
import { useUploadSongMutation } from "../songsApi";
import { setUploadedSongId } from "../songsSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SongStatusBadge } from "./SongStatusBadge";
import { Upload, Music, RotateCcw, Tag } from "lucide-react";
import { toast } from "sonner";

interface Props {
  onClose?: () => void;
}

export function SongUploadForm({ onClose }: Props) {
  const dispatch = useDispatch();
  const [uploadSong, { isLoading }] = useUploadSongMutation();

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploadedSong, setUploadedSong] = useState<{
    id: number;
    title: string;
  } | null>(null);
  const [readyCategory, setReadyCategory] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
    if (f && !title) {
      setTitle(f.name.replace(/\.[^/.]+$/, ""));
    }
  };

  const handleSubmit = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("Title", title);
    formData.append("Artist", artist);
    formData.append("SongFile", file);

    try {
      const result = await uploadSong(formData).unwrap();
      dispatch(setUploadedSongId(result.songID));
      setUploadedSong({ id: result.songID, title: result.title });
      toast.success("השיר הועלה בהצלחה!");
      setTitle("");
      setArtist("");
      setFile(null);
    } catch {
      toast.error("ההעלאה נכשלה. נסי שוב.");
    }
  };

  const handleReady = (categoryName: string | null) => {
    setReadyCategory(categoryName);
    toast.success(`השיר סווג בהצלחה לקטגוריה: ${categoryName ?? "לא ידוע"}`);
    setTimeout(() => {
      onClose?.();
    }, 2000);
  };

  const handleReset = () => {
    setUploadedSong(null);
    setReadyCategory(null);
  };

  return (
    <div className="flex flex-col gap-5" dir="rtl">
      {!uploadedSong ? (
        <>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-300 text-sm">שם השיר</Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="לדוגמה: Bohemian Rhapsody"
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-300 text-sm">אמן</Label>
              <Input
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="לדוגמה: Queen"
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label className="text-slate-300 text-sm">קובץ אודיו *</Label>
              <label className="flex items-center gap-3 px-4 py-3 border border-dashed border-slate-600 rounded-lg cursor-pointer hover:border-indigo-500 hover:bg-indigo-500/5 transition-colors">
                <Music className="w-4 h-4 text-slate-400 shrink-0" />
                <span className={`text-sm truncate ${file ? "text-white" : "text-slate-500"}`}>
                  {file ? file.name : "בחרי קובץ אודיו..."}
                </span>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={isLoading || !file}
            className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Upload className="w-4 h-4" />
            {isLoading ? "מעלה..." : "העלה שיר"}
          </Button>
        </>
      ) : (
        /* מצב אחרי העלאה – מציג סטטוס */
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 p-4 rounded-lg border border-slate-700 bg-slate-800/50">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-white font-medium truncate">
                {uploadedSong.title}
              </p>
              <SongStatusBadge
                songId={uploadedSong.id}
                initialStatus="Pending"
                onReady={handleReady}
              />
            </div>

            {/* קטגוריה כשמוכן */}
            {readyCategory ? (
              <div className="flex items-center gap-2 text-sm text-green-400">
                <Tag className="w-3.5 h-3.5" />
                <span>סווג לקטגוריה: <span className="font-medium">{readyCategory}</span></span>
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                השיר בתהליך עיבוד אוטומטי, זה עשוי לקחת מספר דקות...
              </p>
            )}
          </div>

          {/* כפתור להעלאת שיר נוסף */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="gap-2 border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white self-start"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            העלה שיר נוסף
          </Button>

          <p className="text-xs text-slate-500">
            אם הסטטוס הפך ל"נכשל" – מחקי את השיר והעלי אותו מחדש
          </p>
        </div>
      )}
    </div>
  );
}