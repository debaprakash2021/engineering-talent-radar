import { Loader2 } from "lucide-react";

function Loading({
  message = "Loading...",
}) {
  return (
    <div className="flex min-h-[320px] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-10 w-10 animate-spin text-slate-700" />

        <p className="text-sm font-medium text-slate-600">
          {message}
        </p>
      </div>
    </div>
  );
}

export default Loading;