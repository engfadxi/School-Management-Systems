import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  FileText,
  BarChart3,
  Settings,
  GraduationCap,
  ClipboardList,
  Award,
} from "lucide-react";
import { cn } from "@/app/components/ui/utils";

interface NavItem {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}

interface DashboardSidebarProps {
  userRole: "admin" | "teacher" | "student";
  activeItem: string;
  setActiveItem: (item: string) => void;
}

const adminNavItems: NavItem[] = [
  { name: "Dashboard", icon: LayoutDashboard, href: "dashboard" },
  { name: "Students", icon: Users, href: "students" },
  { name: "Teachers", icon: GraduationCap, href: "teachers" },
  { name: "Courses", icon: BookOpen, href: "courses" },
  { name: "Analytics", icon: BarChart3, href: "analytics" },
  { name: "Calendar", icon: Calendar, href: "calendar" },
  { name: "Reports", icon: FileText, href: "reports" },
  { name: "Settings", icon: Settings, href: "settings" },
];

const teacherNavItems: NavItem[] = [
  { name: "Dashboard", icon: LayoutDashboard, href: "dashboard" },
  { name: "My Classes", icon: BookOpen, href: "classes" },
  { name: "Students", icon: Users, href: "students" },
  { name: "Assignments", icon: ClipboardList, href: "assignments" },
  { name: "Grades", icon: Award, href: "grades" },
  { name: "Calendar", icon: Calendar, href: "calendar" },
  { name: "Reports", icon: FileText, href: "reports" },
];

const studentNavItems: NavItem[] = [
  { name: "Dashboard", icon: LayoutDashboard, href: "dashboard" },
  { name: "My Courses", icon: BookOpen, href: "courses" },
  { name: "Assignments", icon: ClipboardList, href: "assignments" },
  { name: "Grades", icon: Award, href: "grades" },
  { name: "Calendar", icon: Calendar, href: "calendar" },
  { name: "Resources", icon: FileText, href: "resources" },
];

export function DashboardSidebar({
  userRole,
  activeItem,
  setActiveItem,
}: DashboardSidebarProps) {
  const navItems =
    userRole === "admin"
      ? adminNavItems
      : userRole === "teacher"
      ? teacherNavItems
      : studentNavItems;

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-lg bg-blue-500 flex items-center justify-center">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-semibold">EduPortal</h2>
            <p className="text-xs text-gray-400 capitalize">{userRole} Portal</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <button
                  onClick={() => setActiveItem(item.href)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                    activeItem === item.href
                      ? "bg-blue-600 text-white"
                      : "text-gray-300 hover:bg-gray-800"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-700">
        <div className="bg-gray-800 rounded-lg p-4">
          <p className="text-sm font-medium mb-1">Need Help?</p>
          <p className="text-xs text-gray-400 mb-3">
            Contact support for assistance
          </p>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg transition-colors">
            Get Support
          </button>
        </div>
      </div>
    </div>
  );
}
