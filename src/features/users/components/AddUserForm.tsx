import { useState } from "react";
import { useAddStudentsMutation } from "../usersApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export function AddUserForm() {
  const [addStudents, { isLoading }] = useAddStudentsMutation();
  const [fullName, setFullName] = useState("");
  const [id, setId] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!fullName.trim() || !id.trim()) {
      setError("יש למלא שם מלא ותעודת זהות");
      return;
    }
    if (!/^\d{9}$/.test(id)) {
      setError("תעודת זהות חייבת להכיל 9 ספרות");
      return;
    }

    try {
      setError(null);
      await addStudents([{ fullNameUser: fullName, id }]).unwrap();
      setFullName("");
      setId("");
    } catch (err) {
      const error = err as { data?: { message?: string } };
      setError(error?.data?.message ?? "שגיאה בהוספת תלמיד");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Input
          placeholder="שם מלא"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="bg-slate-800 border-slate-700 text-slate-200 placeholder:text-slate-500"
        />
        <Input
          placeholder="תעודת זהות"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="bg-slate-800 border-slate-700 text-slate-200 placeholder:text-slate-500"
          maxLength={9}
        />
        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="bg-indigo-600 hover:bg-indigo-700 shrink-0"
        >
          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "+ הוסף"}
        </Button>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
