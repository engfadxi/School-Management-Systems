import { Card } from "@/app/components/ui/card";
import { Users, BookOpen, GraduationCap, TrendingUp, Award, Calendar } from "lucide-react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const enrollmentData = [
  { month: "Aug", students: 450 },
  { month: "Sep", students: 520 },
  { month: "Oct", students: 580 },
  { month: "Nov", students: 620 },
  { month: "Dec", students: 680 },
  { month: "Jan", students: 720 },
];

const performanceData = [
  { grade: "A", count: 180 },
  { grade: "B", count: 250 },
  { grade: "C", count: 150 },
  { grade: "D", count: 80 },
  { grade: "F", count: 40 },
];

const departmentData = [
  { name: "Science", value: 280, color: "#3b82f6" },
  { name: "Mathematics", value: 240, color: "#10b981" },
  { name: "Languages", value: 200, color: "#f59e0b" },
  { name: "Arts", value: 150, color: "#ef4444" },
];

const stats = [
  {
    title: "Total Students",
    value: "720",
    change: "+12%",
    icon: Users,
    color: "bg-blue-500",
  },
  {
    title: "Total Teachers",
    value: "52",
    change: "+3",
    icon: GraduationCap,
    color: "bg-green-500",
  },
  {
    title: "Active Courses",
    value: "34",
    change: "+2",
    icon: BookOpen,
    color: "bg-purple-500",
  },
  {
    title: "Avg. Performance",
    value: "82%",
    change: "+5%",
    icon: TrendingUp,
    color: "bg-orange-500",
  },
];

export function AdminDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          Admin Dashboard
        </h2>
        <p className="text-gray-500">
          Monitor overall school operations and performance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="text-3xl font-semibold mt-2">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change} from last month</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enrollment Trend */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Student Enrollment Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Grade Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="grade" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Additional Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department Distribution */}
        <Card className="p-6 lg:col-span-1">
          <h3 className="text-lg font-semibold mb-4">Department Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => entry.name}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Activities */}
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3 pb-3 border-b">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">New Student Registration</p>
                <p className="text-sm text-gray-500">15 new students enrolled this week</p>
                <p className="text-xs text-gray-400 mt-1">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3 pb-3 border-b">
              <div className="bg-green-100 p-2 rounded-lg">
                <Award className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Academic Achievement</p>
                <p className="text-sm text-gray-500">Science department achieved 95% pass rate</p>
                <p className="text-xs text-gray-400 mt-1">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Calendar className="h-5 w-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Upcoming Event</p>
                <p className="text-sm text-gray-500">Annual Sports Day scheduled for next week</p>
                <p className="text-xs text-gray-400 mt-1">1 day ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
