import { useGetAllStudentsQuery, useDeleteStudentMutation } from "../usersApi";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

function UserTableSkeleton() {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-slate-700 hover:bg-transparent">
          <TableHead className="text-slate-400 text-right">שם מלא</TableHead>
          <TableHead className="text-slate-400 text-right">תעודת זהות</TableHead>
          <TableHead className="text-slate-400 text-right w-16"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 4 }).map((_, i) => (
          <TableRow key={i} className="border-slate-700">
            <TableCell><Skeleton className="h-4 w-28 bg-slate-700" /></TableCell>
            <TableCell><Skeleton className="h-4 w-20 bg-slate-700" /></TableCell>
            <TableCell><Skeleton className="h-8 w-8 rounded-md bg-slate-700" /></TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function UserTable() {
  const { data: students = [], isLoading } = useGetAllStudentsQuery();
  const [deleteStudent, { isLoading: isDeleting }] = useDeleteStudentMutation();

  if (isLoading) return <UserTableSkeleton />;

  if (students.length === 0) {
    return (
      <p className="text-sm text-slate-500 text-center py-8">
        אין תלמידים רשומים עדיין
      </p>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-slate-700 hover:bg-transparent">
          <TableHead className="text-slate-400 text-right">שם מלא</TableHead>
          <TableHead className="text-slate-400 text-right">תעודת זהות</TableHead>
          <TableHead className="text-slate-400 text-right w-16"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {students.map((student) => (
          <TableRow
            key={student.userID}
            className="border-slate-700 hover:bg-slate-800/50"
          >
            <TableCell className="text-slate-200">{student.fullName}</TableCell>
            <TableCell className="text-slate-400">{student.id}</TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-slate-500 hover:text-red-400"
                onClick={async () => {
                  try {
                    await deleteStudent(student.userID).unwrap();
                    toast.success("התלמיד נמחק בהצלחה!");
                  } catch {
                    toast.error("שגיאה במחיקת תלמיד");
                  }
                }}
                disabled={isDeleting}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}