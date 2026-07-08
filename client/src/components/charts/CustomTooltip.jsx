function CustomTooltip({
  active,
  payload,
  label,
}) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-lg">
      <p className="text-sm font-semibold text-slate-900">
        {label}
      </p>

      <p className="mt-2 text-sm text-slate-600">
        Jobs{" "}
        <span className="font-semibold text-slate-900">
          {payload[0].value}
        </span>
      </p>
    </div>
  );
}

export default CustomTooltip;