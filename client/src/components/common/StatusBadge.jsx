import { Badge } from "@/components/ui/badge";

const variants = {
  success:
    "bg-green-100 text-green-700 hover:bg-green-100",

  warning:
    "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",

  danger:
    "bg-red-100 text-red-700 hover:bg-red-100",

  info:
    "bg-blue-100 text-blue-700 hover:bg-blue-100",

  neutral:
    "bg-slate-100 text-slate-700 hover:bg-slate-100",
};

function StatusBadge({
  label,
  variant = "neutral",
}) {
  return (
    <Badge
      className={variants[variant] ?? variants.neutral}
    >
      {label}
    </Badge>
  );
}

export default StatusBadge;