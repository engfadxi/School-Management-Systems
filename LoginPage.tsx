import { useState } from "react";
import { GraduationCap, LogIn, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";

interface LoginPageProps {
  onLogin: (username: string, role: "admin" | "teacher" | "student") => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const validCredentials: Record<string, { password: string; role: "admin" | "teacher" | "student" }> = {
    admin: { password: "admin123", role: "admin" },
    teacher: { password: "teacher123", role: "teacher" },
    student: { password: "student123", role: "student" },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const user = validCredentials[username];
    if (user && user.password === password) {
      setSuccess(`Welcome back, ${username}!`);
      setTimeout(() => {
        onLogin(username, user.role);
      }, 1000);
    } else {
      setError("Invalid username or password.");
    }
  };

  const fillCredentials = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
    setError("");
    setSuccess("");
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1606761568499-6d2451b23c66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwY2FtcHVzfGVufDF8fHx8MTc2ODgwNTQyMXww&ixlib=rb-4.1.0&q=80&w=1080)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Logo/Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">EduPortal</h1>
            <p className="text-gray-500 mt-2">Welcome back! Please login to your account.</p>
          </div>

          {/* Success Message */}
          {success && (
            <div className="mb-4 p-4 rounded-lg bg-green-100 text-green-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>{success}</span>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-4 rounded-lg bg-red-100 text-red-700">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                <span>{error}</span>
              </div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* Username Field */}
              <div>
                <Label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </Label>
                <Input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  required
                  className="w-full px-4 py-3"
                />
              </div>

              {/* Password Field */}
              <div>
                <Label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </Label>
                <Input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                  className="w-full px-4 py-3"
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <Button type="submit" className="w-full py-3">
                <LogIn className="h-5 w-5 mr-2" />
                Sign In
              </Button>
            </div>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-sm font-semibold text-gray-700 mb-2">Demo Credentials:</p>
            <div className="space-y-1 text-xs text-gray-600">
              <div className="flex justify-between items-center">
                <span>
                  <strong>Admin:</strong> admin / admin123
                </span>
                <button
                  type="button"
                  onClick={() => fillCredentials("admin", "admin123")}
                  className="text-blue-600 hover:text-blue-700 text-xs underline"
                >
                  Use
                </button>
              </div>
              <div className="flex justify-between items-center">
                <span>
                  <strong>Teacher:</strong> teacher / teacher123
                </span>
                <button
                  type="button"
                  onClick={() => fillCredentials("teacher", "teacher123")}
                  className="text-blue-600 hover:text-blue-700 text-xs underline"
                >
                  Use
                </button>
              </div>
              <div className="flex justify-between items-center">
                <span>
                  <strong>Student:</strong> student / student123
                </span>
                <button
                  type="button"
                  onClick={() => fillCredentials("student", "student123")}
                  className="text-blue-600 hover:text-blue-700 text-xs underline"
                >
                  Use
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-white text-sm">
          <p>&copy; 2026 EduPortal. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}