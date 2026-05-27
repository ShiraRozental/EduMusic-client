import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { RootState } from "../app/store";
import { StudentLoginForm } from "../features/auth/components/StudentLoginForm";
import { AdminLoginForm } from "../features/auth/components/AdminLoginForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function LoginPage() {
  const token = useSelector((state: RootState) => state.auth.accessToken);

  // אם כבר מחובר – ישר לשירים
  if (token) {
    return <Navigate to="/songs" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30">
      <div className="w-full max-w-md px-4">
        <h1 className="text-2xl font-semibold text-center mb-6">EduMusic</h1>
        <Tabs defaultValue="student">
          <TabsList className="w-full mb-4">
            <TabsTrigger value="student" className="flex-1">תלמיד</TabsTrigger>
            <TabsTrigger value="admin" className="flex-1">מורה</TabsTrigger>
          </TabsList>
          <TabsContent value="student">
            <StudentLoginForm />
          </TabsContent>
          <TabsContent value="admin">
            <AdminLoginForm />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}