import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  fullPage?: boolean;
}

const sizeMap = {
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-10 h-10",
};

export function LoadingSpinner({
  size = "md",
  className,
  fullPage = false,
}: LoadingSpinnerProps) {
  if (fullPage) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2
          className={cn("animate-spin text-indigo-400", sizeMap[size], className)}
        />
      </div>
    );
  }

  return (
    <Loader2
      className={cn("animate-spin text-indigo-400", sizeMap[size], className)}
    />
  );
}