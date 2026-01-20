import { useState } from "react";
import { TopBar } from "@/app/components/TopBar";
import { DashboardSidebar } from "@/app/components/DashboardSidebar";
import { AdminDashboard } from "@/app/components/AdminDashboard";
import { TeacherDashboard } from "@/app/components/TeacherDashboard";
import { StudentDashboard } from "@/app/components/StudentDashboard";
import { LoginPage } from "@/app/components/LoginPage";
import { Button } from "@/app/components/ui/button";
import { Card } from "@/app/components/ui/card";

type UserRole = "admin" | "teacher" | "student";

interface User {
  role: UserRole;
  name: string;
  notificationCount: number;
}

const users: Record<UserRole, User> = {
  admin: {
    role: "admin",
    name: "Dr. Sarah Johnson",
    notificationCount: 5,
  },
  teacher: {
    role: "teacher",
    name: "Prof. Michael Chen",
    notificationCount: 8,
  },
  student: {
    role: "student",
    name: "Emily Rodriguez",
    notificationCount: 3,
  },
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>("admin");
  const [activeItem, setActiveItem] = useState("dashboard");
  
  const currentUser = users[currentRole];

  const handleLogin = (username: string, role: UserRole) => {
    setCurrentRole(role);
    setIsLoggedIn(true);
    setActiveItem("dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveItem("dashboard");
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderDashboard = () => {
    if (activeItem !== "dashboard") {
      return (
        <div className="p-6">
          <Card className="p-12 text-center">
            <h3 className="text-xl font-semibold mb-2">
              {activeItem.charAt(0).toUpperCase() + activeItem.slice(1)} Module
            </h3>
            <p className="text-gray-500">
              This section is under development. Select "Dashboard" to view the main dashboard.
            </p>
          </Card>
        </div>
      );
    }

    switch (currentRole) {
      case "admin":
        return <AdminDashboard />;
      case "teacher":
        return <TeacherDashboard />;
      case "student":
        return <StudentDashboard />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Role Switcher - For Demo Purposes */}
      <div className="fixed top-4 right-4 z-50 flex gap-2 bg-white p-2 rounded-lg shadow-lg border">
        <span className="text-sm text-gray-500 self-center mr-2">Switch Role:</span>
        {(["admin", "teacher", "student"] as UserRole[]).map((role) => (
          <Button
            key={role}
            size="sm"
            variant={currentRole === role ? "default" : "outline"}
            onClick={() => {
              setCurrentRole(role);
              setActiveItem("dashboard");
            }}
            className="capitalize"
          >
            {role}
          </Button>
        ))}
      </div>

      <div className="flex">
        <DashboardSidebar
          userRole={currentRole}
          activeItem={activeItem}
          setActiveItem={setActiveItem}
        />
        <div className="flex-1 flex flex-col">
          <TopBar
            userRole={currentUser.role}
            userName={currentUser.name}
            notificationCount={currentUser.notificationCount}
            onLogout={handleLogout}
          />
          <main className="flex-1 overflow-auto">
            {renderDashboard()}
          </main>
        </div>
      </div>
    </div>
  );
}