import * as React from "react";
import { Input } from "./input";
import { Label } from "../ui/label";
import type { UseFormRegisterReturn, FieldError } from "react-hook-form";
import { cn } from "../../lib/utils";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  register: UseFormRegisterReturn;
  error?: FieldError;
}

// אין צורך ב-forwardRef - ה-register כבר מכיל ומעביר את ה-ref של react-hook-form
export const FormInput: React.FC<FormInputProps> = ({ 
  label, 
  register, 
  error, 
  className, 
  ...props 
}) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <Label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">
        {label}
      </Label>
      <Input
        // ה-register נפרס בסוף כדי שכל האירועים (onChange, onBlur) וה-ref שלו יחוברו ל-Input
        {...props} 
        {...register}
        className={cn(
          "bg-slate-950 border-slate-700 text-white rounded-2xl h-12 px-4 shadow-inner focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-300",
          error && "border-red-400 focus-visible:ring-red-500",
          className
        )}
      />
      {error && <p className="text-[11px] text-red-400 mr-1">{error.message}</p>}
    </div>
  );
};

FormInput.displayName = "FormInput";