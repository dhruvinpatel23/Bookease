export default function StatCard({ label, value, delta, icon: Icon, tone }) {
  const tones = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    amber: "bg-amber-50 text-amber-500",
    red: "bg-red-50 text-red-500",
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-gray-500">{label}</span>
        <div className={`flex h-8 w-8 items-center justify-center rounded-full ${tones[tone] || tones.blue}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <p className="mt-3 text-3xl font-semibold text-gray-900">{value}</p>
      {delta && <p className="mt-1 text-xs font-medium text-green-600">{delta}</p>}
    </div>
  );
}