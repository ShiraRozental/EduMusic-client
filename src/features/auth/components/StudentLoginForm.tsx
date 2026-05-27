import { useForm } from "react-hook-form";
import { useAppDispatch } from "../../../app/hooks";
import { setCredentials } from "../authSlice";
import { useNavigate } from "react-router-dom";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useLoginStudentMutation } from "../authApi";
import { Music } from "lucide-react";

import { Button } from "../../../components/ui/button";
import { FormInput } from "../../../components/ui/FormInput";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../../components/ui/card";

type StudentLoginDto = {
  id: string;
};

export function StudentLoginForm() {
  const [loginStudent, { isLoading }] = useLoginStudentMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<StudentLoginDto>({
    mode: "onTouched",
  });

  const onSubmit = async (data: StudentLoginDto) => {
    try {
      const result = await loginStudent(data).unwrap();
      dispatch(setCredentials(result));
      navigate("/songs");
    } catch (err) {
      const error = err as FetchBaseQueryError;

      if (error.status === 404) {
        setError("root", {
          type: "manual",
          message: "תעודת הזהות לא נמצאה במערכת",
        });
      } else {
        console.error("Student login failed:", error);
        setError("root", {
          type: "manual",
          message: "אירעה שגיאה בלתי צפויה, אנא נסה שוב מאוחר יותר",
        });
      }
    }
  };

  return (
    <div
      className="w-full min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans select-none"
      dir="rtl"
    >
      <Card className="w-full max-w-md bg-slate-900 border border-slate-800 shadow-[0_0_50px_rgba(79,70,229,0.15)] p-8 rounded-[2rem]">
        <CardHeader className="flex flex-col items-center mb-6 p-0 text-center">
          <div className="bg-indigo-500/10 p-3 rounded-full mb-3">
            <Music className="w-6 h-6 text-indigo-400" />
          </div>
          <CardTitle className="text-2xl font-black text-white tracking-tight">
            כניסת תלמיד
          </CardTitle>
          <CardDescription className="text-slate-400 mt-1">
            הזינו את תעודת הזהות שלכם כדי להיכנס
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5 w-full"
          >
            {/* ID Number Input */}
            <FormInput
              label="תעודת זהות"
              maxLength={9}
              register={register("id", {
                required: "תעודת זהות היא חובה",
                pattern: {
                  value: /^\d{9}$/,
                  message: "חייב להכיל 9 ספרות",
                },
              })}
              error={errors.id}
              placeholder="123456789"
            />

            {errors.root && (
              <p className="text-[11px] text-red-400 text-center">
                {errors.root.message}
              </p>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold rounded-2xl mt-2 shadow-lg shadow-indigo-500/20 transition-all"
            >
              {isLoading ? "מתחבר..." : "כניסה"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
