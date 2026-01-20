import { Card } from "@/app/components/ui/card";
import { BookOpen, Calendar, Award, TrendingUp, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { Button } from "@/app/components/ui/button";
import { Progress } from "@/app/components/ui/progress";

const performanceData = [
  { subject: "Mathematics", score: 85 },
  { subject: "Physics", score: 92 },
  { subject: "Chemistry", score: 78 },
  { subject: "English", score: 88 },
  { subject: "History", score: 80 },
];

const gradeProgressData = [
  { month: "Sep", gpa: 3.2 },
  { month: "Oct", gpa: 3.4 },
  { month: "Nov", gpa: 3.5 },
  { month: "Dec", gpa: 3.6 },
  { month: "Jan", gpa: 3.7 },
];

const stats = [
  {
    title: "Current GPA",
    value: "3.7",
    subtitle: "Out of 4.0",
    icon: Award,
    color: "bg-blue-500",
  },
  {
    title: "Enrolled Courses",
    value: "6",
    subtitle: "Active this semester",
    icon: BookOpen,
    color: "bg-green-500",
  },
  {
    title: "Assignments",
    value: "4",
    subtitle: "Due this week",
    icon: Calendar,
    color: "bg-orange-500",
  },
  {
    title: "Overall Progress",
    value: "78%",
    subtitle: "Semester completion",
    icon: TrendingUp,
    color: "bg-purple-500",
  },
];

const upcomingAssignments = [
  { 
    title: "Mathematics Problem Set", 
    course: "Calculus II", 
    dueDate: "Jan 18, 2026",
    status: "pending",
    priority: "high"
  },
  { 
    title: "Physics Lab Report", 
    course: "Physics", 
    dueDate: "Jan 19, 2026",
    status: "in-progress",
    priority: "medium"
  },
  { 
    title: "English Essay", 
    course: "Literature", 
    dueDate: "Jan 20, 2026",
    status: "not-started",
    priority: "low"
  },
];

const recentGrades = [
  { assignment: "Chemistry Quiz 3", score: 95, grade: "A", date: "Jan 14" },
  { assignment: "History Essay", score: 88, grade: "B+", date: "Jan 12" },
  { assignment: "Math Test 2", score: 92, grade: "A-", date: "Jan 10" },
];

const courseProgress = [
  { course: "Mathematics", progress: 85, grade: "A" },
  { course: "Physics", progress: 78, grade: "B+" },
  { course: "Chemistry", progress: 92, grade: "A" },
  { course: "English", progress: 70, grade: "B" },
  { course: "History", progress: 88, grade: "A-" },
  { course: "Computer Science", progress: 95, grade: "A" },
];

export function StudentDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          Student Dashboard
        </h2>
        <p className="text-gray-500">
          Track your academic progress and important activities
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
        {/* Subject Performance */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Subject Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" angle={-15} textAnchor="end" height={80} />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="score" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* GPA Progress */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">GPA Progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={gradeProgressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 4]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="gpa" stroke="#10b981" strokeWidth={2} name="GPA" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Assignments */}
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Upcoming Assignments</h3>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {upcomingAssignments.map((assignment, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-lg ${
                  assignment.priority === "high" ? "bg-red-100" :
                  assignment.priority === "medium" ? "bg-orange-100" :
                  "bg-blue-100"
                }`}>
                  {assignment.status === "in-progress" ? (
                    <Clock className={`h-5 w-5 ${
                      assignment.priority === "high" ? "text-red-600" :
                      assignment.priority === "medium" ? "text-orange-600" :
                      "text-blue-600"
                    }`} />
                  ) : (
                    <AlertCircle className={`h-5 w-5 ${
                      assignment.priority === "high" ? "text-red-600" :
                      assignment.priority === "medium" ? "text-orange-600" :
                      "text-blue-600"
                    }`} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{assignment.title}</p>
                  <p className="text-sm text-gray-500">{assignment.course}</p>
                  <p className="text-xs text-gray-400 mt-1">Due: {assignment.dueDate}</p>
                </div>
                <Button size="sm" variant="outline">Start</Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Grades */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Grades</h3>
            <Award className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {recentGrades.map((item, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-start justify-between mb-1">
                  <p className="font-medium text-sm">{item.assignment}</p>
                  <span className="text-lg font-semibold text-green-600">{item.grade}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{item.score}/100</span>
                  <span>{item.date}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Course Progress */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Course Progress</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courseProgress.map((course, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">{course.course}</span>
                <span className="text-sm font-semibold text-blue-600">{course.grade}</span>
              </div>
              <div className="flex items-center gap-3">
                <Progress value={course.progress} className="flex-1" />
                <span className="text-sm text-gray-500 min-w-[3rem] text-right">{course.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
