import { Card } from "@/app/components/ui/card";
import { BookOpen, Users, ClipboardList, Award, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Button } from "@/app/components/ui/button";

const attendanceData = [
  { day: "Mon", present: 28, absent: 2 },
  { day: "Tue", present: 30, absent: 0 },
  { day: "Wed", present: 27, absent: 3 },
  { day: "Thu", present: 29, absent: 1 },
  { day: "Fri", present: 28, absent: 2 },
];

const gradeData = [
  { week: "Week 1", average: 75 },
  { week: "Week 2", average: 78 },
  { week: "Week 3", average: 82 },
  { week: "Week 4", average: 85 },
];

const stats = [
  {
    title: "My Classes",
    value: "4",
    subtitle: "Active classes",
    icon: BookOpen,
    color: "bg-blue-500",
  },
  {
    title: "Total Students",
    value: "120",
    subtitle: "Across all classes",
    icon: Users,
    color: "bg-green-500",
  },
  {
    title: "Assignments",
    value: "8",
    subtitle: "Pending grading",
    icon: ClipboardList,
    color: "bg-orange-500",
  },
  {
    title: "Avg. Performance",
    value: "85%",
    subtitle: "+3% this month",
    icon: Award,
    color: "bg-purple-500",
  },
];

const upcomingClasses = [
  { subject: "Mathematics", grade: "Grade 10", time: "9:00 AM - 10:00 AM", room: "Room 201" },
  { subject: "Algebra", grade: "Grade 11", time: "10:30 AM - 11:30 AM", room: "Room 203" },
  { subject: "Calculus", grade: "Grade 12", time: "1:00 PM - 2:00 PM", room: "Room 205" },
];

const recentAssignments = [
  { title: "Quadratic Equations", class: "Grade 10", submitted: 28, total: 30, status: "pending" },
  { title: "Trigonometry Quiz", class: "Grade 11", submitted: 30, total: 30, status: "complete" },
  { title: "Calculus Problem Set", class: "Grade 12", submitted: 18, total: 25, status: "overdue" },
];

export function TeacherDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          Teacher Dashboard
        </h2>
        <p className="text-gray-500">
          Manage your classes and academic activities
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
                  <p className="text-sm text-gray-500 mt-1">{stat.subtitle}</p>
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
        {/* Attendance Tracking */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Weekly Attendance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="present" fill="#10b981" name="Present" />
              <Bar dataKey="absent" fill="#ef4444" name="Absent" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Grade Trend */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Class Average Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={gradeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="average" stroke="#3b82f6" strokeWidth={2} name="Average Grade" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Classes */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Today's Classes</h3>
            <Clock className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {upcomingClasses.map((cls, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="bg-blue-500 p-2 rounded-lg">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{cls.subject}</p>
                  <p className="text-sm text-gray-500">{cls.grade} • {cls.room}</p>
                  <p className="text-xs text-gray-400 mt-1">{cls.time}</p>
                </div>
                <Button size="sm" variant="outline">View</Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Assignment Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Assignment Status</h3>
            <ClipboardList className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {recentAssignments.map((assignment, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="font-medium">{assignment.title}</p>
                    <p className="text-sm text-gray-500">{assignment.class}</p>
                  </div>
                  {assignment.status === "complete" && (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  )}
                  {assignment.status === "pending" && (
                    <Clock className="h-5 w-5 text-orange-500" />
                  )}
                  {assignment.status === "overdue" && (
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    Submitted: {assignment.submitted}/{assignment.total}
                  </p>
                  <Button size="sm" variant="link">Grade →</Button>
                </div>
                <div className="mt-2 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${(assignment.submitted / assignment.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
