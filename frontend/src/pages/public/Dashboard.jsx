import { useState } from "react";
import {
  Plus,
  Clock as ClockIcon,
  Bell,
  CalendarCheck,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import Sidebar from "../../components/common/Sidebar";
import StatCard from "../../components/common/StatCard";
import AppointmentRow from "../../components/common/AppointmentRow";

const upcomingAppointments = [
  {
    initials: "AL",
    service: "Dental Checkup",
    status: "Confirmed",
    provider: "Dr. Sarah Mitchell",
    date: "Jun 25, 2026",
    time: "10:00 AM",
    price: 80,
  },
  {
    initials: "AL",
    service: "Tooth Cleaning",
    status: "Confirmed",
    provider: "Dr. Sarah Mitchell",
    date: "Jun 28, 2026",
    time: "03:00 PM",
    price: 80,
  },
  {
    initials: "AL",
    service: "Personal Training",
    status: "Confirmed",
    provider: "James Torres",
    date: "Jun 24, 2026",
    time: "09:00 AM",
    price: 60,
  },
];

const notifications = [
  {
    icon: CheckCircle2,
    tone: "text-green-600 bg-green-50",
    title: "Appointment Confirmed",
    body: "Your dental checkup with Dr. Sarah Mitchell is confirmed for Jun 25 at 10:00 AM.",
  },
  {
    icon: Bell,
    tone: "text-amber-500 bg-amber-50",
    title: "Appointment Reminder",
    body: "You have a personal training session with James Torres tomorrow.",
  },
];

const services = ["Hair & Beauty", "Dental Care", "Personal Training", "Wellness Spa"];
const providers = ["Dr. Sarah Mitchell", "James Torres", "Dr. Alan Cho"];

export default function Dashboard() {
  const [service, setService] = useState(services[0]);
  const [provider, setProvider] = useState(providers[0]);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-full border border-gray-100 bg-white p-2 text-gray-500 hover:text-gray-700"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-500" />
            </button>
          </div>
        </div>

        {/* Greeting banner */}
        <div className="mb-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-sm">
          <h2 className="text-xl font-semibold">Good morning, Alex! 👋</h2>
          <p className="mt-1 text-sm text-blue-100">
            You have 4 upcoming appointments this week.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50">
              <Plus className="h-4 w-4" />
              Book Appointment
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20">
              <ClockIcon className="h-4 w-4" />
              View Appointments
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium text-white hover:bg-white/20">
              <Bell className="h-4 w-4" />
              Notifications
            </button>
          </div>
        </div>

        {/* Stat cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Booked" value="24" delta="+3 vs last month" icon={CalendarCheck} tone="blue" />
          <StatCard label="Completed" value="18" icon={CheckCircle2} tone="green" />
          <StatCard label="Upcoming" value="4" icon={Clock} tone="amber" />
          <StatCard label="Cancelled" value="2" icon={XCircle} tone="red" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left column */}
          <div className="space-y-6 lg:col-span-2">
            {/* Next appointment */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-base font-semibold text-gray-900">Next Appointment</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-blue-600 text-white">
                    <span className="text-[10px] font-medium uppercase leading-none">Jun</span>
                    <span className="text-lg font-semibold leading-none">25</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-900">Dental Checkup</p>
                      <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600">
                        Confirmed
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">Dr. Sarah Mitchell</p>
                    <p className="mt-1 flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <ClockIcon className="h-3.5 w-3.5" /> 10:00 AM
                      </span>
                      <span>$80</span>
                    </p>
                  </div>
                </div>
                <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50">
                  View
                </button>
              </div>
            </div>

            {/* Upcoming appointments */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-base font-semibold text-gray-900">Upcoming Appointments</h3>
                <button className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline">
                  View all <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {upcomingAppointments.map((appt, i) => (
                  <AppointmentRow key={i} appointment={appt} />
                ))}
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Quick book */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-base font-semibold text-gray-900">Quick Book</h3>

              <label className="mb-1 block text-xs font-medium text-gray-500">SERVICE</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mb-4 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none"
              >
                {services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>

              <label className="mb-1 block text-xs font-medium text-gray-500">PROVIDER</label>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="mb-5 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none"
              >
                {providers.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>

              <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-medium text-white hover:bg-blue-700">
                Find Slots <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Recent notifications */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-base font-semibold text-gray-900">Recent Notifications</h3>
                <button className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline">
                  See all <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {notifications.map((n, i) => (
                  <div key={i} className="flex gap-3 py-3">
                    <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${n.tone}`}>
                      <n.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{n.title}</p>
                      <p className="text-xs text-gray-400">{n.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}