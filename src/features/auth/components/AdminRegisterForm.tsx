import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch } from "../../../app/hooks";
import { setCredentials } from "../authSlice";
import { useNavigate, Link } from "react-router-dom";
import type { AdminRegisterDto } from "../../../types/auth.types";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useRegisterAdminMutation } from "../authApi";
import { Music, Eye, EyeOff } from "lucide-react";

// Shadcn UI components
import { Button } from "../../../components/ui/button";
import { FormInput } from "../../../components/ui/FormInput";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../../../components/ui/card";

export function AdminRegisterForm() {
  const [registerAdmin, { isLoading }] = useRegisterAdminMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<AdminRegisterDto>({
    mode: "onTouched",
  });

  // Handle form submission and API errors
  const onSubmit = async (data: AdminRegisterDto) => {
    try {
      const result = await registerAdmin(data).unwrap();
      dispatch(setCredentials(result));
      navigate("/admin/songs");

    } catch (err) {
      const error = err as FetchBaseQueryError;

      // Handle conflict error (duplicate email/ID)
      if (error.status === 409) {
        setError("root", {
          type: "manual",
          message: "כתובת האימייל או תעודת הזהות כבר קיימים במערכת",
        });
      } else {
        console.error("Registration failed:", error);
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
      {/* Dark theme card with subtle indigo glow */}
      <Card className="w-full max-w-md bg-slate-900 border border-slate-800 shadow-[0_0_50px_rgba(79,70,229,0.15)] p-8 rounded-[2rem]">
        <CardHeader className="flex flex-col items-center mb-6 p-0 text-center">
          <div className="bg-indigo-500/10 p-3 rounded-full mb-3">
            <Music className="w-6 h-6 text-indigo-400" />
          </div>
          <CardTitle className="text-2xl font-black text-white tracking-tight">
            הצטרפות ל-EduMusic
          </CardTitle>
          <CardDescription className="text-slate-400 mt-1">
            צרו חשבון והתחילו לנהל את המוזיקה שלכם
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5 w-full"
          >
            {/* Full Name Input */}
            <FormInput
              label="שם מלא"
              register={register("fullName", { required: "שם מלא הוא חובה" })}
              error={errors.fullName}
              placeholder="ישראל ישראלי"
            />

            {/* Email Input */}
            <FormInput
              label="כתובת אימייל"
              type="email"
              register={register("email", {
                required: "אימייל הוא חובה",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "כתובת אימייל לא תקינה",
                },
              })}
              error={errors.email}
              placeholder="name@example.com"
            />

            {/* ID Number Input */}
            <FormInput
              label="תעודת זהות"
              maxLength={9}
              register={register("id", {
                required: "תעודת זהות היא חובה",
                pattern: { value: /^\d{9}$/, message: "חייב להכיל 9 ספרות" },
              })}
              error={errors.id}
              placeholder="123456789"
            />

            {/* Password Input */}
            <div className="relative">
              <FormInput
                label="סיסמה"
                type={showPassword ? "text" : "password"}
                register={register("password", {
                  required: "סיסמה היא חובה",
                  minLength: {
                    value: 6,
                    message: "הסיסמה חייבת להכיל לפחות 6 תווים",
                  },
                })}
                error={errors.password}
                placeholder="••••••••"
                // הוספת פאדינג שמאלי כדי שהטקסט לא ייכנס מתחת לכפתור העין
                className="pl-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-[42px] text-slate-400 hover:text-white transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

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
              {isLoading ? "מעבד נתונים..." : "סיום הרשמה וכניסה"}
            </Button>
          </form>

          {/* Manual footer text to avoid CardFooter background styling */}
          <div className="mt-6 text-center text-sm text-slate-500">
            כבר יש לך חשבון?{" "}
            <Link
              to="/login"
              className="text-indigo-400 hover:text-indigo-300 font-bold underline transition-colors"
            >
              להתחברות
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
