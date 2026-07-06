import { Eye, RotateCcw, X } from "lucide-react";

export default function AppointmentRow({ appointment }) {
  const { initials, service, status, provider, date, time, price } = appointment;

  const statusStyles = {
    Confirmed: "bg-green-50 text-green-600",
    Pending: "bg-amber-50 text-amber-600",
    Cancelled: "bg-red-50 text-red-500",
  };

  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600">
          {initials}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-gray-900">{service}</p>
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                statusStyles[status] || statusStyles.Confirmed
              }`}
            >
              {status}
            </span>
          </div>
          <p className="text-xs text-gray-400">
            {provider} · {date} · {time}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-semibold text-blue-600">${price}</span>
        <div className="flex items-center gap-2 text-gray-400">
          <button aria-label="View appointment" className="hover:text-gray-600">
            <Eye className="h-4 w-4" />
          </button>
          <button aria-label="Reschedule appointment" className="hover:text-gray-600">
            <RotateCcw className="h-4 w-4" />
          </button>
          <button aria-label="Cancel appointment" className="hover:text-red-500">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}