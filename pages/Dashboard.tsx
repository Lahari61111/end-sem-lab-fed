import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  LogOut,
  LayoutDashboard,
  BookOpen,
  Calendar,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  TrendingUp,
  Clock,
  Award
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';

// Mock data for charts
const gradeHistory = [
  { semester: 'Fall 2022', gpa: 3.2 },
  { semester: 'Spring 2023', gpa: 3.4 },
  { semester: 'Fall 2023', gpa: 3.5 },
  { semester: 'Spring 2024', gpa: 3.8 },
];

const attendanceData = [
  { subject: 'Math', present: 90, absent: 10 },
  { subject: 'Physics', present: 85, absent: 15 },
  { subject: 'CS', present: 98, absent: 2 },
  { subject: 'History', present: 92, absent: 8 },
];

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-brand-600">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">Portal</span>
            </div>
            <button onClick={toggleSidebar} className="lg:hidden text-slate-500">
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-6">
            <NavItem icon={<LayoutDashboard />} label="Dashboard" active />
            <NavItem icon={<BookOpen />} label="My Courses" />
            <NavItem icon={<Calendar />} label="Schedule" />
            <NavItem icon={<Award />} label="Grades" />
            <NavItem icon={<Settings />} label="Settings" />
          </nav>

          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center space-x-3 p-2 bg-slate-50 rounded-lg mb-4">
              <img
                src={user?.avatarUrl}
                alt={user?.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{user?.name}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="w-full flex items-center justify-center space-x-2 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center">
            <button
              onClick={toggleSidebar}
              className="mr-4 text-slate-500 hover:text-slate-700 lg:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden md:flex relative max-w-md w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search courses, assignments..."
                className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-brand-200 outline-none"
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-auto p-6 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
            <p className="text-slate-500">Welcome back, {user?.name.split(' ')[0]}! Here's your academic summary.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="Current GPA"
              value="3.8"
              trend="+0.2"
              icon={<TrendingUp className="w-6 h-6 text-emerald-500" />}
              color="emerald"
            />
            <StatCard
              title="Completed Credits"
              value="42/120"
              trend="35%"
              icon={<BookOpen className="w-6 h-6 text-brand-500" />}
              color="brand"
            />
            <StatCard
              title="Attendance Rate"
              value="94%"
              trend="-1%"
              trendDown
              icon={<Clock className="w-6 h-6 text-blue-500" />}
              color="blue"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* GPA Trend */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Academic Performance</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={gradeHistory}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="semester" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                    <YAxis domain={[0, 4]} axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="gpa"
                      stroke="#0d9488"
                      strokeWidth={3}
                      dot={{ r: 6, strokeWidth: 2, fill: '#fff' }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Attendance Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Attendance Overview</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend />
                    <Bar dataKey="present" fill="#14b8a6" radius={[4, 4, 0, 0]} name="Present %" />
                    <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} name="Absent %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Upcoming Assignments */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">Upcoming Assignments</h3>
                <button className="text-sm text-brand-600 font-medium hover:text-brand-700">View All</button>
             </div>
             <div className="divide-y divide-slate-100">
                <AssignmentRow course="Computer Science 101" task="Data Structures Project" due="Tomorrow, 11:59 PM" status="Pending" />
                <AssignmentRow course="Calculus II" task="Weekly Problem Set" due="Oct 24, 5:00 PM" status="In Progress" />
                <AssignmentRow course="History of Art" task="Renaissance Essay" due="Oct 28, 11:59 PM" status="Pending" />
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Helper Components
const NavItem = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <a
    href="#"
    className={`
      flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors
      ${active 
        ? 'bg-brand-50 text-brand-700 font-medium' 
        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }
    `}
  >
    {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-5 h-5' })}
    <span>{label}</span>
  </a>
);

const StatCard = ({ title, value, trend, trendDown = false, icon, color }: any) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 bg-${color}-50 rounded-lg`}>
        {icon}
      </div>
      <span className={`text-sm font-medium ${trendDown ? 'text-red-500' : 'text-emerald-500'} bg-slate-50 px-2 py-1 rounded-full`}>
        {trend}
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const AssignmentRow = ({ course, task, due, status }: any) => (
  <div className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
    <div className="flex items-start space-x-4">
      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
        <BookOpen className="w-5 h-5 text-slate-500" />
      </div>
      <div>
        <h4 className="font-medium text-slate-900">{task}</h4>
        <p className="text-sm text-slate-500">{course}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-medium text-slate-900">{due}</p>
      <span className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1
        ${status === 'Pending' ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800'}
      `}>
        {status}
      </span>
    </div>
  </div>
);

export default DashboardPage;