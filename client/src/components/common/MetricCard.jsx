import { Card, CardContent } from "@/components/ui/card";

function MetricCard({
  title,
  value,
  description,
  icon,
  footer,
  className = "",
}) {
  return (
    <Card
      className={`transition-shadow duration-300 hover:shadow-lg ${className}`}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">
              {title}
            </p>

            <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              {value}
            </h3>

            {description && (
              <p className="mt-2 text-sm text-slate-500">
                {description}
              </p>
            )}
          </div>

          {icon && (
            <div className="rounded-xl bg-slate-100 p-3 text-2xl text-slate-700">
              {icon}
            </div>
          )}
        </div>

        {footer && (
          <div className="mt-5 border-t border-slate-200 pt-4">
            {footer}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default MetricCard;