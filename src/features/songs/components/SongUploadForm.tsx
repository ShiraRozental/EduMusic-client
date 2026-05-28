import { useState } from "react";
import { useUploadSongMutation } from "../songsApi";
import { Button } from "@/components/ui/button";
import { Upload, Music, X, Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
  onClose?: () => void;
}

export function SongUploadForm({ onClose }: Props) {
  const [uploadSong] = useUploadSongMutation();
  const [isLoading, setIsLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    setFiles((prev) => {
      const existing = new Set(prev.map((f) => f.name));
      return [...prev, ...selected.filter((f) => !existing.has(f.name))];
    });
    e.target.value = "";
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    setIsLoading(true);

    const filesToUpload = [...files];
    setFiles([]);

    let succeeded = 0;
    let failed = 0;

    await Promise.all(
      filesToUpload.map(async (file) => {
        const formData = new FormData();
        formData.append("SongFile", file);
        try {
          await uploadSong(formData).unwrap();
          succeeded++;
        } catch {
          failed++;
        }
      })
    );

    setIsLoading(false);

    if (succeeded > 0) toast.success(`${succeeded} שירים הועלו בהצלחה!`);
    if (failed > 0) toast.error(`${failed} שירים נכשלו`);

    onClose?.();
  };

  return (
    <div className="flex flex-col gap-5" dir="rtl">
      <label className="flex flex-col items-center justify-center gap-3 px-4 py-8 border-2 border-dashed border-slate-600 rounded-xl cursor-pointer hover:border-indigo-500 hover:bg-indigo-500/5 transition-colors">
        <div className="bg-indigo-500/10 p-3 rounded-full">
          <Music className="w-6 h-6 text-indigo-400" />
        </div>
        <div className="text-center">
          <p className="text-sm text-white font-medium">לחצי לבחירת שירים</p>
          <p className="text-xs text-slate-500 mt-0.5">ניתן לבחור מספר קבצים בו-זמנית</p>
        </div>
        <input
          type="file"
          accept="audio/*"
          multiple
          onChange={handleFilesChange}
          className="hidden"
        />
      </label>

      {files.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="text-xs text-slate-400">{files.length} קבצים נבחרו</p>
            <label className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer transition-colors">
              <Plus className="w-3.5 h-3.5" />
              הוסיפי עוד
              <input
                type="file"
                accept="audio/*"
                multiple
                onChange={handleFilesChange}
                className="hidden"
              />
            </label>
          </div>

          <div className="flex flex-col gap-1.5 max-h-52 overflow-y-auto">
            {files.map((file, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-800 gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Music className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span className="text-sm text-white truncate">
                    {file.name.replace(/\.[^/.]+$/, "")}
                  </span>
                </div>
                <button
                  onClick={() => handleRemoveFile(index)}
                  className="text-slate-500 hover:text-red-400 transition-colors shrink-0"
                  disabled={isLoading}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <Button
        onClick={handleUpload}
        disabled={isLoading || files.length === 0}
        className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            מעלה {files.length === 0 ? "..." : `${files.length} שירים...`}
          </>
        ) : (
          <>
            <Upload className="w-4 h-4" />
            {files.length > 0 ? `העלה ${files.length} שירים` : "בחרי קבצים"}
          </>
        )}
      </Button>
    </div>
  );
}