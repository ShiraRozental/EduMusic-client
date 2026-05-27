import { useState } from "react";
import { useDispatch } from "react-redux";
import { useUploadSongMutation } from "../songsApi";
import { setUploadedSongId } from "../songsSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SongUploadForm() {
  const dispatch = useDispatch();
  const [uploadSong, { isLoading, isError }] = useUploadSongMutation();

  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
    setFileName(f?.name ?? "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append("Title", title);
    formData.append("Artist", artist);
    formData.append("SongFile", file);

    try {
      const result = await uploadSong(formData).unwrap();
      dispatch(setUploadedSongId(result.songId));
      setTitle("");
      setArtist("");
      setFile(null);
      setFileName("");
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-lg">העלאת שיר חדש</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="title">שם השיר *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="לדוגמה: Bohemian Rhapsody"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="artist">אמן</Label>
            <Input
              id="artist"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              placeholder="לדוגמה: Queen"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>קובץ *</Label>
            <label className="flex items-center gap-3 px-3 py-2 border border-dashed rounded-md cursor-pointer text-sm text-muted-foreground hover:bg-muted/50 transition-colors">
              <span>🎵</span>
              <span className={file ? "text-foreground" : ""}>
                {fileName || "בחרי קובץ אודיו..."}
              </span>
              <input
                type="file"
                accept="audio/*"
                onChange={handleFileChange}
                required
                className="hidden"
              />
            </label>
          </div>

          {isError && (
            <p className="text-sm text-destructive">ההעלאה נכשלה. נסי שוב.</p>
          )}

          <Button
            type="submit"
            disabled={isLoading || !file}
            className="self-start"
          >
            {isLoading ? "מעלה..." : "העלה שיר"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
