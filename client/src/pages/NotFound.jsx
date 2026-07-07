import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
      <h1 className="text-7xl font-bold text-slate-900">
        404
      </h1>

      <p className="mt-4 text-lg text-slate-600">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-lg bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-800"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

export default NotFound;