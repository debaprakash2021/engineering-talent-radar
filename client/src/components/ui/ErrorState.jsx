import { TriangleAlert } from "lucide-react";

function ErrorState({
  title = "Something went wrong",
  description = "Unable to load the requested data.",
}) {
  return (
    <div className="flex min-h-[320px] items-center justify-center">
      <div className="max-w-md text-center">
        <TriangleAlert className="mx-auto h-12 w-12 text-red-500" />

        <h2 className="mt-4 text-xl font-semibold text-slate-900">
          {title}
        </h2>

        <p className="mt-2 text-slate-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default ErrorState;