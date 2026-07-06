import { NavLink } from "react-router-dom";
import {
  Calendar,
  LayoutDashboard,
  CalendarPlus,
  Clock,
  Bell,
  User,
  Menu,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/book-appointment", label: "Book Appointment", icon: CalendarPlus },
  { to: "/my-appointments", label: "My Appointments", icon: Clock },
  { to: "/notifications", label: "Notifications", icon: Bell, badge: true },
  { to: "/profile", label: "Profile", icon: User },
];

export default function Sidebar({ user }) {
  const currentUser = user || {
    name: "Alex Johnson",
    email: "alex@bookease.com",
    initials: "AJ",
  };

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-gray-100 bg-white">
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
            <Calendar className="h-5 w-5 text-white" strokeWidth={2.25} />
          </div>
          <span className="text-lg font-semibold text-gray-900">BookEase</span>
        </div>
        <button
          type="button"
          aria-label="Toggle menu"
          className="rounded-md p-1 text-gray-400 hover:bg-gray-50 hover:text-gray-600"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Section label */}
      <div className="px-5 pb-2 pt-2">
        <span className="text-xs font-medium text-gray-400">Customer</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 px-3">
        {navItems.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-[18px] w-[18px] ${
                      isActive ? "text-white" : "text-gray-400"
                    }`}
                  />
                  {label}
                </span>
                {badge && (
                  <span className="h-2 w-2 rounded-full bg-blue-500" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User footer */}
      <div className="flex items-center gap-3 border-t border-gray-100 px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-600">
          {currentUser.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-gray-900">
            {currentUser.name}
          </p>
          <p className="truncate text-xs text-gray-400">{currentUser.email}</p>
        </div>
      </div>
    </aside>
  );
}