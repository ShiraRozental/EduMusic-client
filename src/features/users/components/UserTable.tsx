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
import { Loader2, Trash2 } from "lucide-react";

export function UserTable() {
  const { data: students = [], isLoading } = useGetAllStudentsQuery();
  const [deleteStudent, { isLoading: isDeleting }] = useDeleteStudentMutation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-32">
        <Loader2 className="w-5 h-5 animate-spin text-indigo-400" />
      </div>
    );
  }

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
          <TableRow key={student.userID} className="border-slate-700 hover:bg-slate-800/50">
            <TableCell className="text-slate-200">{student.fullName}</TableCell>
            <TableCell className="text-slate-400">{student.id}</TableCell>
            <TableCell>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-slate-500 hover:text-red-400"
                onClick={() => deleteStudent(student.userID)}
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