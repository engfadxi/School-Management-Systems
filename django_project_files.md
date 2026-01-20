# Django Educational Dashboard - Complete Project Files

## Base Template (dashboard/templates/base.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Education Dashboard - {{ user_role|title }}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <style>
        body { font-family: system-ui, -apple-system, sans-serif; }
    </style>
</head>
<body class="bg-gray-50">
    <!-- Top Bar -->
    <div class="h-16 border-b bg-white px-6 flex items-center justify-between sticky top-0 z-10">
        <div class="flex items-center gap-4 flex-1">
            <h1 class="text-xl font-semibold text-gray-900">Education Dashboard</h1>
            <div class="relative max-w-md flex-1">
                <input type="search" placeholder="Search..." 
                    class="pl-10 pr-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <i data-lucide="search" class="absolute left-3 top-3 h-4 w-4 text-gray-400"></i>
            </div>
        </div>
        
        <div class="flex items-center gap-3">
            <!-- Notifications -->
            <div class="relative">
                <button onclick="toggleNotifications()" class="p-2 hover:bg-gray-100 rounded-lg relative">
                    <i data-lucide="bell" class="h-5 w-5"></i>
                    {% if notification_count > 0 %}
                    <span class="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {{ notification_count }}
                    </span>
                    {% endif %}
                </button>
                <div id="notificationMenu" class="hidden absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border">
                    <div class="p-3 border-b font-semibold">Notifications</div>
                    <div class="max-h-80 overflow-y-auto">
                        <div class="p-3 hover:bg-gray-50 border-b">
                            <div class="font-medium">New Assignment Posted</div>
                            <div class="text-sm text-gray-500">Mathematics: Complete exercises 1-10</div>
                            <div class="text-xs text-gray-400 mt-1">2 hours ago</div>
                        </div>
                        <div class="p-3 hover:bg-gray-50 border-b">
                            <div class="font-medium">Grade Updated</div>
                            <div class="text-sm text-gray-500">Physics Quiz - Score: 95/100</div>
                            <div class="text-xs text-gray-400 mt-1">5 hours ago</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- User Menu -->
            <div class="relative">
                <button onclick="toggleUserMenu()" class="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg">
                    <div class="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                        <i data-lucide="user" class="h-5 w-5"></i>
                    </div>
                    <div class="hidden md:flex flex-col items-start">
                        <span class="text-sm font-medium">{{ user_name }}</span>
                        <span class="text-xs text-gray-500">{{ user_role|title }}</span>
                    </div>
                </button>
                <div id="userMenu" class="hidden absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border">
                    <div class="p-2 border-b font-semibold">My Account</div>
                    <a href="#" class="flex items-center gap-2 p-2 hover:bg-gray-50">
                        <i data-lucide="user" class="h-4 w-4"></i>
                        <span>Profile</span>
                    </a>
                    <a href="#" class="flex items-center gap-2 p-2 hover:bg-gray-50">
                        <i data-lucide="settings" class="h-4 w-4"></i>
                        <span>Settings</span>
                    </a>
                    <div class="border-t"></div>
                    <a href="#" class="flex items-center gap-2 p-2 hover:bg-gray-50 text-red-600">
                        <i data-lucide="log-out" class="h-4 w-4"></i>
                        <span>Log out</span>
                    </a>
                </div>
            </div>
        </div>
    </div>

    <div class="flex">
        <!-- Sidebar -->
        <div class="w-64 bg-gray-900 text-white min-h-screen">
            <div class="p-6 border-b border-gray-700">
                <div class="flex items-center gap-2">
                    <div class="h-10 w-10 rounded-lg bg-blue-500 flex items-center justify-center">
                        <i data-lucide="graduation-cap" class="h-6 w-6"></i>
                    </div>
                    <div>
                        <h2 class="font-semibold">EduPortal</h2>
                        <p class="text-xs text-gray-400">{{ user_role|title }} Portal</p>
                    </div>
                </div>
            </div>

            <nav class="p-4">
                <ul class="space-y-2">
                    {% if user_role == 'admin' %}
                        <li><a href="{% url 'dashboard:admin_dashboard' %}" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white">
                            <i data-lucide="layout-dashboard" class="h-5 w-5"></i><span>Dashboard</span>
                        </a></li>
                        <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                            <i data-lucide="users" class="h-5 w-5"></i><span>Students</span>
                        </a></li>
                        <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                            <i data-lucide="graduation-cap" class="h-5 w-5"></i><span>Teachers</span>
                        </a></li>
                        <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                            <i data-lucide="book-open" class="h-5 w-5"></i><span>Courses</span>
                        </a></li>
                    {% elif user_role == 'teacher' %}
                        <li><a href="{% url 'dashboard:teacher_dashboard' %}" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white">
                            <i data-lucide="layout-dashboard" class="h-5 w-5"></i><span>Dashboard</span>
                        </a></li>
                        <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                            <i data-lucide="book-open" class="h-5 w-5"></i><span>My Classes</span>
                        </a></li>
                        <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                            <i data-lucide="users" class="h-5 w-5"></i><span>Students</span>
                        </a></li>
                        <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                            <i data-lucide="clipboard-list" class="h-5 w-5"></i><span>Assignments</span>
                        </a></li>
                    {% else %}
                        <li><a href="{% url 'dashboard:student_dashboard' %}" class="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white">
                            <i data-lucide="layout-dashboard" class="h-5 w-5"></i><span>Dashboard</span>
                        </a></li>
                        <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                            <i data-lucide="book-open" class="h-5 w-5"></i><span>My Courses</span>
                        </a></li>
                        <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                            <i data-lucide="clipboard-list" class="h-5 w-5"></i><span>Assignments</span>
                        </a></li>
                        <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                            <i data-lucide="award" class="h-5 w-5"></i><span>Grades</span>
                        </a></li>
                    {% endif %}
                    <li><a href="#" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800">
                        <i data-lucide="calendar" class="h-5 w-5"></i><span>Calendar</span>
                    </a></li>
                </ul>
            </nav>

            <div class="p-4 border-t border-gray-700 mt-auto">
                <div class="bg-gray-800 rounded-lg p-4">
                    <p class="text-sm font-medium mb-1">Need Help?</p>
                    <p class="text-xs text-gray-400 mb-3">Contact support for assistance</p>
                    <button class="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg">
                        Get Support
                    </button>
                </div>
            </div>
        </div>

        <!-- Main Content -->
        <div class="flex-1">
            <main class="overflow-auto">
                {% block content %}{% endblock %}
            </main>
        </div>
    </div>

    <!-- Role Switcher - Demo -->
    <div class="fixed top-4 right-4 z-50 flex gap-2 bg-white p-2 rounded-lg shadow-lg border">
        <span class="text-sm text-gray-500 self-center mr-2">Switch Role:</span>
        <a href="{% url 'dashboard:admin_dashboard' %}" class="px-3 py-1 text-sm rounded {% if user_role == 'admin' %}bg-blue-500 text-white{% else %}bg-white border hover:bg-gray-50{% endif %}">Admin</a>
        <a href="{% url 'dashboard:teacher_dashboard' %}" class="px-3 py-1 text-sm rounded {% if user_role == 'teacher' %}bg-blue-500 text-white{% else %}bg-white border hover:bg-gray-50{% endif %}">Teacher</a>
        <a href="{% url 'dashboard:student_dashboard' %}" class="px-3 py-1 text-sm rounded {% if user_role == 'student' %}bg-blue-500 text-white{% else %}bg-white border hover:bg-gray-50{% endif %}">Student</a>
    </div>

    <script>
        lucide.createIcons();
        
        function toggleNotifications() {
            const menu = document.getElementById('notificationMenu');
            menu.classList.toggle('hidden');
        }
        
        function toggleUserMenu() {
            const menu = document.getElementById('userMenu');
            menu.classList.toggle('hidden');
        }
        
        document.addEventListener('click', function(event) {
            const notificationMenu = document.getElementById('notificationMenu');
            const userMenu = document.getElementById('userMenu');
            if (!event.target.closest('[onclick*="toggleNotifications"]') && !notificationMenu.contains(event.target)) {
                notificationMenu.classList.add('hidden');
            }
            if (!event.target.closest('[onclick*="toggleUserMenu"]') && !userMenu.contains(event.target)) {
                userMenu.classList.add('hidden');
            }
        });
    </script>
    {% block extra_js %}{% endblock %}
</body>
</html>
```

## Admin Dashboard Template (dashboard/templates/dashboard/admin_dashboard.html)

```html
{% extends 'base.html' %}

{% block content %}
<div class="p-6 space-y-6">
    <div>
        <h2 class="text-2xl font-semibold text-gray-900">Admin Dashboard</h2>
        <p class="text-gray-500">Monitor overall school operations and performance</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {% for stat in stats %}
        <div class="bg-white rounded-lg border p-6">
            <div class="flex items-start justify-between">
                <div>
                    <p class="text-sm text-gray-500">{{ stat.title }}</p>
                    <p class="text-3xl font-semibold mt-2">{{ stat.value }}</p>
                    <p class="text-sm text-green-600 mt-1">{{ stat.change }} from last month</p>
                </div>
                <div class="bg-{{ stat.color }}-500 p-3 rounded-lg">
                    <i data-lucide="{{ stat.icon }}" class="h-6 w-6 text-white"></i>
                </div>
            </div>
        </div>
        {% endfor %}
    </div>

    <!-- Charts Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Enrollment Trend -->
        <div class="bg-white rounded-lg border p-6">
            <h3 class="text-lg font-semibold mb-4">Student Enrollment Trend</h3>
            <canvas id="enrollmentChart" height="250"></canvas>
        </div>

        <!-- Grade Distribution -->
        <div class="bg-white rounded-lg border p-6">
            <h3 class="text-lg font-semibold mb-4">Grade Distribution</h3>
            <canvas id="gradeChart" height="250"></canvas>
        </div>
    </div>

    <!-- Recent Activities -->
    <div class="bg-white rounded-lg border p-6">
        <h3 class="text-lg font-semibold mb-4">Recent Activities</h3>
        <div class="space-y-4">
            <div class="flex items-start gap-3 pb-3 border-b">
                <div class="bg-blue-100 p-2 rounded-lg">
                    <i data-lucide="users" class="h-5 w-5 text-blue-600"></i>
                </div>
                <div class="flex-1">
                    <p class="font-medium">New Student Registration</p>
                    <p class="text-sm text-gray-500">15 new students enrolled this week</p>
                    <p class="text-xs text-gray-400 mt-1">2 hours ago</p>
                </div>
            </div>
            <div class="flex items-start gap-3 pb-3 border-b">
                <div class="bg-green-100 p-2 rounded-lg">
                    <i data-lucide="award" class="h-5 w-5 text-green-600"></i>
                </div>
                <div class="flex-1">
                    <p class="font-medium">Academic Achievement</p>
                    <p class="text-sm text-gray-500">Science department achieved 95% pass rate</p>
                    <p class="text-xs text-gray-400 mt-1">5 hours ago</p>
                </div>
            </div>
        </div>
    </div>
</div>
{% endblock %}

{% block extra_js %}
<script>
    // Enrollment Chart
    const enrollmentCtx = document.getElementById('enrollmentChart').getContext('2d');
    new Chart(enrollmentCtx, {
        type: 'line',
        data: {
            labels: {{ enrollment_data|map(attribute='month')|list|safe }},
            datasets: [{
                label: 'Students',
                data: {{ enrollment_data|map(attribute='students')|list|safe }},
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    // Grade Chart
    const gradeCtx = document.getElementById('gradeChart').getContext('2d');
    new Chart(gradeCtx, {
        type: 'bar',
        data: {
            labels: {{ performance_data|map(attribute='grade')|list|safe }},
            datasets: [{
                label: 'Count',
                data: {{ performance_data|map(attribute='count')|list|safe }},
                backgroundColor: 'rgb(16, 185, 129)'
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
    
    lucide.createIcons();
</script>
{% endblock %}
```

## Teacher Dashboard Template (dashboard/templates/dashboard/teacher_dashboard.html)

```html
{% extends 'base.html' %}

{% block content %}
<div class="p-6 space-y-6">
    <div>
        <h2 class="text-2xl font-semibold text-gray-900">Teacher Dashboard</h2>
        <p class="text-gray-500">Manage your classes and academic activities</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {% for stat in stats %}
        <div class="bg-white rounded-lg border p-6">
            <div class="flex items-start justify-between">
                <div>
                    <p class="text-sm text-gray-500">{{ stat.title }}</p>
                    <p class="text-3xl font-semibold mt-2">{{ stat.value }}</p>
                    <p class="text-sm text-gray-500 mt-1">{{ stat.subtitle }}</p>
                </div>
                <div class="bg-{{ stat.color }}-500 p-3 rounded-lg">
                    <i data-lucide="{{ stat.icon }}" class="h-6 w-6 text-white"></i>
                </div>
            </div>
        </div>
        {% endfor %}
    </div>

    <!-- Activity Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Today's Classes -->
        <div class="bg-white rounded-lg border p-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-semibold">Today's Classes</h3>
                <i data-lucide="clock" class="h-5 w-5 text-gray-400"></i>
            </div>
            <div class="space-y-3">
                {% for cls in upcoming_classes %}
                <div class="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div class="bg-blue-500 p-2 rounded-lg">
                        <i data-lucide="book-open" class="h-5 w-5 text-white"></i>
                    </div>
                    <div class="flex-1">
                        <p class="font-medium">{{ cls.subject }}</p>
                        <p class="text-sm text-gray-500">{{ cls.grade }} • {{ cls.room }}</p>
                        <p class="text-xs text-gray-400 mt-1">{{ cls.time }}</p>
                    </div>
                    <button class="px-3 py-1 text-sm border rounded hover:bg-gray-100">View</button>
                </div>
                {% endfor %}
            </div>
        </div>

        <!-- Assignment Status -->
        <div class="bg-white rounded-lg border p-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-semibold">Assignment Status</h3>
                <i data-lucide="clipboard-list" class="h-5 w-5 text-gray-400"></i>
            </div>
            <div class="space-y-3">
                {% for assignment in assignments %}
                <div class="p-3 bg-gray-50 rounded-lg">
                    <div class="flex items-start justify-between mb-2">
                        <div class="flex-1">
                            <p class="font-medium">{{ assignment.title }}</p>
                            <p class="text-sm text-gray-500">{{ assignment.class }}</p>
                        </div>
                        {% if assignment.status == 'complete' %}
                            <i data-lucide="check-circle" class="h-5 w-5 text-green-500"></i>
                        {% elif assignment.status == 'pending' %}
                            <i data-lucide="clock" class="h-5 w-5 text-orange-500"></i>
                        {% else %}
                            <i data-lucide="alert-circle" class="h-5 w-5 text-red-500"></i>
                        {% endif %}
                    </div>
                    <div class="flex items-center justify-between mb-2">
                        <p class="text-sm text-gray-500">Submitted: {{ assignment.submitted }}/{{ assignment.total }}</p>
                        <a href="#" class="text-sm text-blue-600">Grade →</a>
                    </div>
                    <div class="bg-gray-200 rounded-full h-2">
                        <div class="bg-blue-500 h-2 rounded-full" style="width: {{ assignment.submitted|floatformat:0|divide:assignment.total|multiply:100 }}%"></div>
                    </div>
                </div>
                {% endfor %}
            </div>
        </div>
    </div>
</div>
{% endblock %}

{% block extra_js %}
<script>
    lucide.createIcons();
</script>
{% endblock %}
```

## Student Dashboard Template (dashboard/templates/dashboard/student_dashboard.html)

```html
{% extends 'base.html' %}

{% block content %}
<div class="p-6 space-y-6">
    <div>
        <h2 class="text-2xl font-semibold text-gray-900">Student Dashboard</h2>
        <p class="text-gray-500">Track your academic progress and important activities</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {% for stat in stats %}
        <div class="bg-white rounded-lg border p-6">
            <div class="flex items-start justify-between">
                <div>
                    <p class="text-sm text-gray-500">{{ stat.title }}</p>
                    <p class="text-3xl font-semibold mt-2">{{ stat.value }}</p>
                    <p class="text-sm text-gray-500 mt-1">{{ stat.subtitle }}</p>
                </div>
                <div class="bg-{{ stat.color }}-500 p-3 rounded-lg">
                    <i data-lucide="{{ stat.icon }}" class="h-6 w-6 text-white"></i>
                </div>
            </div>
        </div>
        {% endfor %}
    </div>

    <!-- Activity Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Upcoming Assignments -->
        <div class="bg-white rounded-lg border p-6 lg:col-span-2">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-semibold">Upcoming Assignments</h3>
                <i data-lucide="calendar" class="h-5 w-5 text-gray-400"></i>
            </div>
            <div class="space-y-3">
                {% for assignment in upcoming_assignments %}
                <div class="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <div class="{% if assignment.priority == 'high' %}bg-red-100{% elif assignment.priority == 'medium' %}bg-orange-100{% else %}bg-blue-100{% endif %} p-2 rounded-lg">
                        <i data-lucide="alert-circle" class="h-5 w-5 {% if assignment.priority == 'high' %}text-red-600{% elif assignment.priority == 'medium' %}text-orange-600{% else %}text-blue-600{% endif %}"></i>
                    </div>
                    <div class="flex-1">
                        <p class="font-medium">{{ assignment.title }}</p>
                        <p class="text-sm text-gray-500">{{ assignment.course }}</p>
                        <p class="text-xs text-gray-400 mt-1">Due: {{ assignment.due_date }}</p>
                    </div>
                    <button class="px-3 py-1 text-sm border rounded hover:bg-gray-100">Start</button>
                </div>
                {% endfor %}
            </div>
        </div>

        <!-- Recent Grades -->
        <div class="bg-white rounded-lg border p-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-semibold">Recent Grades</h3>
                <i data-lucide="award" class="h-5 w-5 text-gray-400"></i>
            </div>
            <div class="space-y-3">
                {% for item in recent_grades %}
                <div class="p-3 bg-gray-50 rounded-lg">
                    <div class="flex items-start justify-between mb-1">
                        <p class="font-medium text-sm">{{ item.assignment }}</p>
                        <span class="text-lg font-semibold text-green-600">{{ item.grade }}</span>
                    </div>
                    <div class="flex items-center justify-between text-xs text-gray-500">
                        <span>{{ item.score }}/100</span>
                        <span>{{ item.date }}</span>
                    </div>
                </div>
                {% endfor %}
            </div>
        </div>
    </div>

    <!-- Course Progress -->
    <div class="bg-white rounded-lg border p-6">
        <h3 class="text-lg font-semibold mb-4">Course Progress</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            {% for course in course_progress %}
            <div class="p-4 bg-gray-50 rounded-lg">
                <div class="flex items-center justify-between mb-2">
                    <span class="font-medium">{{ course.course }}</span>
                    <span class="text-sm font-semibold text-blue-600">{{ course.grade }}</span>
                </div>
                <div class="flex items-center gap-3">
                    <div class="flex-1 bg-gray-200 rounded-full h-2">
                        <div class="bg-blue-500 h-2 rounded-full" style="width: {{ course.progress }}%"></div>
                    </div>
                    <span class="text-sm text-gray-500 min-w-[3rem] text-right">{{ course.progress }}%</span>
                </div>
            </div>
            {% endfor %}
        </div>
    </div>
</div>
{% endblock %}

{% block extra_js %}
<script>
    lucide.createIcons();
</script>
{% endblock %}
```

## Setup Instructions

1. **Create project:**
```bash
django-admin startproject education_dashboard
cd education_dashboard
python manage.py startapp dashboard
```

2. **Install dependencies:**
```bash
pip install Django
```

3. **Create the folder structure and copy all templates above**

4. **Run migrations:**
```bash
python manage.py migrate
```

5. **Run the server:**
```bash
python manage.py runserver
```

6. **Access the dashboard:**
- Admin: http://localhost:8000/admin/
- Teacher: http://localhost:8000/teacher/
- Student: http://localhost:8000/student/

The role switcher at the top-right allows you to toggle between different user views!
