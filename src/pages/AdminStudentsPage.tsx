import { UserTable } from "../features/users/components/UserTable";
import { AddUserForm } from "../features/users/components/AddUserForm";
import { ImportExcelButton } from "../features/users/components/ImportExcelButton";
import { Users } from "lucide-react";

export function AdminStudentsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 flex flex-col gap-6" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-indigo-400" />
          <h1 className="text-2xl font-semibold text-white">ניהול תלמידים</h1>
        </div>
        <ImportExcelButton />
      </div>

      {/* טופס הוספה */}
      <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
        <p className="text-sm text-slate-400 mb-3">הוספת תלמיד ידנית</p>
        <AddUserForm />
      </div>

      {/* טבלה */}
      <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
        <UserTable />
      </div>
    </div>
  );
}