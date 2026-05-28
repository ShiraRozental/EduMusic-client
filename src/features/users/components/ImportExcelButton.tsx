import { useRef } from "react";
import { useImportExcelMutation } from "../usersApi";
import { Button } from "@/components/ui/button";
import { Loader2, Upload } from "lucide-react";
import { toast } from "sonner";

export function ImportExcelButton() {
  const [importExcel, { isLoading }] = useImportExcelMutation();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      await importExcel(formData).unwrap();
      toast.success("הקובץ יובא בהצלחה!");
    } catch (err) {
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message ?? "שגיאה בייבוא קובץ");
    }

    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        className="hidden"
        onChange={handleFileChange}
      />
      <Button
        variant="outline"
        className="border-slate-700 text-slate-300 hover:bg-slate-800"
        onClick={() => inputRef.current?.click()}
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin ml-2" />
        ) : (
          <Upload className="w-4 h-4 ml-2" />
        )}
        ייבוא מ-Excel
      </Button>
    </>
  );
}