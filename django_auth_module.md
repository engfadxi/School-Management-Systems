# Django Login Module - Complete Authentication System

## 1. Updated Models (dashboard/models.py)

```python
from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    """Extended User model with role-based access"""
    ROLE_CHOICES = (
        ('admin', 'Administrator'),
        ('teacher', 'Teacher'),
        ('student', 'Student'),
    )
    
    role = models.CharField(max_length=10, choices=ROLE_CHOICES, default='student')
    phone = models.CharField(max_length=15, blank=True, null=True)
    date_of_birth = models.DateField(blank=True, null=True)
    profile_picture = models.ImageField(upload_to='profiles/', blank=True, null=True)
    
    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"
    
    class Meta:
        verbose_name = 'User'
        verbose_name_plural = 'Users'
```

## 2. Updated Settings (education_dashboard/settings.py)

```python
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = 'django-insecure-your-secret-key-here-change-in-production'

DEBUG = True

ALLOWED_HOSTS = []

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'dashboard',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'education_dashboard.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'education_dashboard.wsgi.application'

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# Custom User Model
AUTH_USER_MODEL = 'dashboard.User'

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

STATIC_URL = 'static/'
STATICFILES_DIRS = [BASE_DIR / 'dashboard' / 'static']
MEDIA_URL = 'media/'
MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# Login/Logout URLs
LOGIN_URL = 'dashboard:login'
LOGIN_REDIRECT_URL = 'dashboard:redirect_dashboard'
LOGOUT_REDIRECT_URL = 'dashboard:login'
```

## 3. Updated URLs (dashboard/urls.py)

```python
from django.urls import path
from . import views

app_name = 'dashboard'

urlpatterns = [
    # Authentication URLs
    path('login/', views.login_view, name='login'),
    path('logout/', views.logout_view, name='logout'),
    path('register/', views.register_view, name='register'),
    
    # Dashboard redirect based on role
    path('', views.redirect_dashboard, name='redirect_dashboard'),
    
    # Role-specific dashboards
    path('admin/', views.admin_dashboard, name='admin_dashboard'),
    path('teacher/', views.teacher_dashboard, name='teacher_dashboard'),
    path('student/', views.student_dashboard, name='student_dashboard'),
]
```

## 4. Updated Views (dashboard/views.py)

```python
from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.contrib.auth.forms import UserCreationForm
from .models import User
from .forms import LoginForm, UserRegistrationForm

# Authentication Views
def login_view(request):
    """Handle user login"""
    if request.user.is_authenticated:
        return redirect('dashboard:redirect_dashboard')
    
    if request.method == 'POST':
        form = LoginForm(request.POST)
        if form.is_valid():
            username = form.cleaned_data['username']
            password = form.cleaned_data['password']
            user = authenticate(request, username=username, password=password)
            
            if user is not None:
                login(request, user)
                messages.success(request, f'Welcome back, {user.first_name or user.username}!')
                return redirect('dashboard:redirect_dashboard')
            else:
                messages.error(request, 'Invalid username or password.')
    else:
        form = LoginForm()
    
    return render(request, 'dashboard/login.html', {'form': form})

def logout_view(request):
    """Handle user logout"""
    logout(request)
    messages.success(request, 'You have been logged out successfully.')
    return redirect('dashboard:login')

def register_view(request):
    """Handle user registration"""
    if request.user.is_authenticated:
        return redirect('dashboard:redirect_dashboard')
    
    if request.method == 'POST':
        form = UserRegistrationForm(request.POST)
        if form.is_valid():
            user = form.save()
            messages.success(request, 'Registration successful! Please log in.')
            return redirect('dashboard:login')
    else:
        form = UserRegistrationForm()
    
    return render(request, 'dashboard/register.html', {'form': form})

@login_required
def redirect_dashboard(request):
    """Redirect user to appropriate dashboard based on role"""
    user = request.user
    if user.role == 'admin':
        return redirect('dashboard:admin_dashboard')
    elif user.role == 'teacher':
        return redirect('dashboard:teacher_dashboard')
    elif user.role == 'student':
        return redirect('dashboard:student_dashboard')
    else:
        messages.error(request, 'Invalid user role.')
        return redirect('dashboard:login')

@login_required
def admin_dashboard(request):
    """Admin dashboard - only accessible by admin users"""
    if request.user.role != 'admin':
        messages.error(request, 'Access denied. Admin privileges required.')
        return redirect('dashboard:redirect_dashboard')
    
    context = {
        'user_role': 'admin',
        'user_name': request.user.get_full_name() or request.user.username,
        'notification_count': 5,
        'stats': [
            {'title': 'Total Students', 'value': '720', 'change': '+12%', 'icon': 'users', 'color': 'blue'},
            {'title': 'Total Teachers', 'value': '52', 'change': '+3', 'icon': 'graduation-cap', 'color': 'green'},
            {'title': 'Active Courses', 'value': '34', 'change': '+2', 'icon': 'book', 'color': 'purple'},
            {'title': 'Avg. Performance', 'value': '82%', 'change': '+5%', 'icon': 'trending-up', 'color': 'orange'},
        ],
        'enrollment_data': [
            {'month': 'Aug', 'students': 450},
            {'month': 'Sep', 'students': 520},
            {'month': 'Oct', 'students': 580},
            {'month': 'Nov', 'students': 620},
            {'month': 'Dec', 'students': 680},
            {'month': 'Jan', 'students': 720},
        ],
        'performance_data': [
            {'grade': 'A', 'count': 180},
            {'grade': 'B', 'count': 250},
            {'grade': 'C', 'count': 150},
            {'grade': 'D', 'count': 80},
            {'grade': 'F', 'count': 40},
        ]
    }
    return render(request, 'dashboard/admin_dashboard.html', context)

@login_required
def teacher_dashboard(request):
    """Teacher dashboard - only accessible by teacher users"""
    if request.user.role != 'teacher':
        messages.error(request, 'Access denied. Teacher privileges required.')
        return redirect('dashboard:redirect_dashboard')
    
    context = {
        'user_role': 'teacher',
        'user_name': request.user.get_full_name() or request.user.username,
        'notification_count': 8,
        'stats': [
            {'title': 'My Classes', 'value': '4', 'subtitle': 'Active classes', 'icon': 'book', 'color': 'blue'},
            {'title': 'Total Students', 'value': '120', 'subtitle': 'Across all classes', 'icon': 'users', 'color': 'green'},
            {'title': 'Assignments', 'value': '8', 'subtitle': 'Pending grading', 'icon': 'clipboard', 'color': 'orange'},
            {'title': 'Avg. Performance', 'value': '85%', 'subtitle': '+3% this month', 'icon': 'award', 'color': 'purple'},
        ],
        'upcoming_classes': [
            {'subject': 'Mathematics', 'grade': 'Grade 10', 'time': '9:00 AM - 10:00 AM', 'room': 'Room 201'},
            {'subject': 'Algebra', 'grade': 'Grade 11', 'time': '10:30 AM - 11:30 AM', 'room': 'Room 203'},
            {'subject': 'Calculus', 'grade': 'Grade 12', 'time': '1:00 PM - 2:00 PM', 'room': 'Room 205'},
        ],
        'assignments': [
            {'title': 'Quadratic Equations', 'class': 'Grade 10', 'submitted': 28, 'total': 30, 'status': 'pending'},
            {'title': 'Trigonometry Quiz', 'class': 'Grade 11', 'submitted': 30, 'total': 30, 'status': 'complete'},
            {'title': 'Calculus Problem Set', 'class': 'Grade 12', 'submitted': 18, 'total': 25, 'status': 'overdue'},
        ]
    }
    return render(request, 'dashboard/teacher_dashboard.html', context)

@login_required
def student_dashboard(request):
    """Student dashboard - only accessible by student users"""
    if request.user.role != 'student':
        messages.error(request, 'Access denied. Student privileges required.')
        return redirect('dashboard:redirect_dashboard')
    
    context = {
        'user_role': 'student',
        'user_name': request.user.get_full_name() or request.user.username,
        'notification_count': 3,
        'stats': [
            {'title': 'Current GPA', 'value': '3.7', 'subtitle': 'Out of 4.0', 'icon': 'award', 'color': 'blue'},
            {'title': 'Enrolled Courses', 'value': '6', 'subtitle': 'Active this semester', 'icon': 'book', 'color': 'green'},
            {'title': 'Assignments', 'value': '4', 'subtitle': 'Due this week', 'icon': 'calendar', 'color': 'orange'},
            {'title': 'Overall Progress', 'value': '78%', 'subtitle': 'Semester completion', 'icon': 'trending-up', 'color': 'purple'},
        ],
        'upcoming_assignments': [
            {'title': 'Mathematics Problem Set', 'course': 'Calculus II', 'due_date': 'Jan 18, 2026', 'status': 'pending', 'priority': 'high'},
            {'title': 'Physics Lab Report', 'course': 'Physics', 'due_date': 'Jan 19, 2026', 'status': 'in-progress', 'priority': 'medium'},
            {'title': 'English Essay', 'course': 'Literature', 'due_date': 'Jan 20, 2026', 'status': 'not-started', 'priority': 'low'},
        ],
        'recent_grades': [
            {'assignment': 'Chemistry Quiz 3', 'score': 95, 'grade': 'A', 'date': 'Jan 14'},
            {'assignment': 'History Essay', 'score': 88, 'grade': 'B+', 'date': 'Jan 12'},
            {'assignment': 'Math Test 2', 'score': 92, 'grade': 'A-', 'date': 'Jan 10'},
        ],
        'course_progress': [
            {'course': 'Mathematics', 'progress': 85, 'grade': 'A'},
            {'course': 'Physics', 'progress': 78, 'grade': 'B+'},
            {'course': 'Chemistry', 'progress': 92, 'grade': 'A'},
            {'course': 'English', 'progress': 70, 'grade': 'B'},
            {'course': 'History', 'progress': 88, 'grade': 'A-'},
            {'course': 'Computer Science', 'progress': 95, 'grade': 'A'},
        ]
    }
    return render(request, 'dashboard/student_dashboard.html', context)
```

## 5. Forms (dashboard/forms.py)

```python
from django import forms
from django.contrib.auth.forms import UserCreationForm
from .models import User

class LoginForm(forms.Form):
    """Login form"""
    username = forms.CharField(
        max_length=150,
        widget=forms.TextInput(attrs={
            'class': 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
            'placeholder': 'Username'
        })
    )
    password = forms.CharField(
        widget=forms.PasswordInput(attrs={
            'class': 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
            'placeholder': 'Password'
        })
    )

class UserRegistrationForm(UserCreationForm):
    """User registration form with role selection"""
    email = forms.EmailField(
        required=True,
        widget=forms.EmailInput(attrs={
            'class': 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
            'placeholder': 'Email'
        })
    )
    first_name = forms.CharField(
        max_length=30,
        required=True,
        widget=forms.TextInput(attrs={
            'class': 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
            'placeholder': 'First Name'
        })
    )
    last_name = forms.CharField(
        max_length=30,
        required=True,
        widget=forms.TextInput(attrs={
            'class': 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
            'placeholder': 'Last Name'
        })
    )
    
    class Meta:
        model = User
        fields = ['username', 'email', 'first_name', 'last_name', 'role', 'password1', 'password2']
        widgets = {
            'username': forms.TextInput(attrs={
                'class': 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
                'placeholder': 'Username'
            }),
            'role': forms.Select(attrs={
                'class': 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
            })
        }
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['password1'].widget.attrs.update({
            'class': 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
            'placeholder': 'Password'
        })
        self.fields['password2'].widget.attrs.update({
            'class': 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
            'placeholder': 'Confirm Password'
        })
```

## 6. Login Template (dashboard/templates/dashboard/login.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Education Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="bg-gradient-to-br from-blue-500 to-purple-600 min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md">
        <!-- Login Card -->
        <div class="bg-white rounded-2xl shadow-2xl p-8">
            <!-- Logo/Header -->
            <div class="text-center mb-8">
                <div class="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4">
                    <i data-lucide="graduation-cap" class="h-8 w-8 text-white"></i>
                </div>
                <h1 class="text-3xl font-bold text-gray-900">EduPortal</h1>
                <p class="text-gray-500 mt-2">Welcome back! Please login to your account.</p>
            </div>

            <!-- Messages -->
            {% if messages %}
                {% for message in messages %}
                <div class="mb-4 p-4 rounded-lg {% if message.tags == 'error' %}bg-red-100 text-red-700{% elif message.tags == 'success' %}bg-green-100 text-green-700{% else %}bg-blue-100 text-blue-700{% endif %}">
                    <div class="flex items-center gap-2">
                        <i data-lucide="{% if message.tags == 'error' %}alert-circle{% elif message.tags == 'success' %}check-circle{% else %}info{% endif %}" class="h-5 w-5"></i>
                        <span>{{ message }}</span>
                    </div>
                </div>
                {% endfor %}
            {% endif %}

            <!-- Login Form -->
            <form method="POST" action="{% url 'dashboard:login' %}">
                {% csrf_token %}
                
                <div class="space-y-4">
                    <!-- Username Field -->
                    <div>
                        <label for="{{ form.username.id_for_label }}" class="block text-sm font-medium text-gray-700 mb-2">
                            Username
                        </label>
                        {{ form.username }}
                        {% if form.username.errors %}
                            <p class="mt-1 text-sm text-red-600">{{ form.username.errors.0 }}</p>
                        {% endif %}
                    </div>

                    <!-- Password Field -->
                    <div>
                        <label for="{{ form.password.id_for_label }}" class="block text-sm font-medium text-gray-700 mb-2">
                            Password
                        </label>
                        {{ form.password }}
                        {% if form.password.errors %}
                            <p class="mt-1 text-sm text-red-600">{{ form.password.errors.0 }}</p>
                        {% endif %}
                    </div>

                    <!-- Remember Me & Forgot Password -->
                    <div class="flex items-center justify-between">
                        <label class="flex items-center">
                            <input type="checkbox" class="rounded border-gray-300 text-blue-500 focus:ring-blue-500">
                            <span class="ml-2 text-sm text-gray-600">Remember me</span>
                        </label>
                        <a href="#" class="text-sm text-blue-600 hover:text-blue-700">Forgot password?</a>
                    </div>

                    <!-- Submit Button -->
                    <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2">
                        <i data-lucide="log-in" class="h-5 w-5"></i>
                        <span>Sign In</span>
                    </button>
                </div>
            </form>

            <!-- Divider -->
            <div class="relative my-6">
                <div class="absolute inset-0 flex items-center">
                    <div class="w-full border-t border-gray-300"></div>
                </div>
                <div class="relative flex justify-center text-sm">
                    <span class="px-2 bg-white text-gray-500">OR</span>
                </div>
            </div>

            <!-- Register Link -->
            <div class="text-center">
                <p class="text-gray-600">Don't have an account? 
                    <a href="{% url 'dashboard:register' %}" class="text-blue-600 hover:text-blue-700 font-semibold">Sign up</a>
                </p>
            </div>

            <!-- Demo Credentials -->
            <div class="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p class="text-sm font-semibold text-gray-700 mb-2">Demo Credentials:</p>
                <div class="space-y-1 text-xs text-gray-600">
                    <p><strong>Admin:</strong> admin / admin123</p>
                    <p><strong>Teacher:</strong> teacher / teacher123</p>
                    <p><strong>Student:</strong> student / student123</p>
                </div>
            </div>
        </div>

        <!-- Footer -->
        <div class="text-center mt-6 text-white text-sm">
            <p>&copy; 2026 EduPortal. All rights reserved.</p>
        </div>
    </div>

    <script>
        lucide.createIcons();
    </script>
</body>
</html>
```

## 7. Register Template (dashboard/templates/dashboard/register.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register - Education Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="bg-gradient-to-br from-blue-500 to-purple-600 min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-2xl">
        <!-- Register Card -->
        <div class="bg-white rounded-2xl shadow-2xl p-8">
            <!-- Logo/Header -->
            <div class="text-center mb-8">
                <div class="inline-flex items-center justify-center w-16 h-16 bg-blue-500 rounded-full mb-4">
                    <i data-lucide="graduation-cap" class="h-8 w-8 text-white"></i>
                </div>
                <h1 class="text-3xl font-bold text-gray-900">Create Account</h1>
                <p class="text-gray-500 mt-2">Join EduPortal and start your learning journey</p>
            </div>

            <!-- Messages -->
            {% if messages %}
                {% for message in messages %}
                <div class="mb-4 p-4 rounded-lg {% if message.tags == 'error' %}bg-red-100 text-red-700{% elif message.tags == 'success' %}bg-green-100 text-green-700{% else %}bg-blue-100 text-blue-700{% endif %}">
                    <div class="flex items-center gap-2">
                        <i data-lucide="{% if message.tags == 'error' %}alert-circle{% elif message.tags == 'success' %}check-circle{% else %}info{% endif %}" class="h-5 w-5"></i>
                        <span>{{ message }}</span>
                    </div>
                </div>
                {% endfor %}
            {% endif %}

            <!-- Registration Form -->
            <form method="POST" action="{% url 'dashboard:register' %}">
                {% csrf_token %}
                
                <div class="space-y-4">
                    <!-- Personal Information -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label for="{{ form.first_name.id_for_label }}" class="block text-sm font-medium text-gray-700 mb-2">
                                First Name *
                            </label>
                            {{ form.first_name }}
                            {% if form.first_name.errors %}
                                <p class="mt-1 text-sm text-red-600">{{ form.first_name.errors.0 }}</p>
                            {% endif %}
                        </div>

                        <div>
                            <label for="{{ form.last_name.id_for_label }}" class="block text-sm font-medium text-gray-700 mb-2">
                                Last Name *
                            </label>
                            {{ form.last_name }}
                            {% if form.last_name.errors %}
                                <p class="mt-1 text-sm text-red-600">{{ form.last_name.errors.0 }}</p>
                            {% endif %}
                        </div>
                    </div>

                    <!-- Account Information -->
                    <div>
                        <label for="{{ form.username.id_for_label }}" class="block text-sm font-medium text-gray-700 mb-2">
                            Username *
                        </label>
                        {{ form.username }}
                        {% if form.username.errors %}
                            <p class="mt-1 text-sm text-red-600">{{ form.username.errors.0 }}</p>
                        {% endif %}
                    </div>

                    <div>
                        <label for="{{ form.email.id_for_label }}" class="block text-sm font-medium text-gray-700 mb-2">
                            Email Address *
                        </label>
                        {{ form.email }}
                        {% if form.email.errors %}
                            <p class="mt-1 text-sm text-red-600">{{ form.email.errors.0 }}</p>
                        {% endif %}
                    </div>

                    <div>
                        <label for="{{ form.role.id_for_label }}" class="block text-sm font-medium text-gray-700 mb-2">
                            Role *
                        </label>
                        {{ form.role }}
                        {% if form.role.errors %}
                            <p class="mt-1 text-sm text-red-600">{{ form.role.errors.0 }}</p>
                        {% endif %}
                    </div>

                    <!-- Password Fields -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label for="{{ form.password1.id_for_label }}" class="block text-sm font-medium text-gray-700 mb-2">
                                Password *
                            </label>
                            {{ form.password1 }}
                            {% if form.password1.errors %}
                                <p class="mt-1 text-sm text-red-600">{{ form.password1.errors.0 }}</p>
                            {% endif %}
                        </div>

                        <div>
                            <label for="{{ form.password2.id_for_label }}" class="block text-sm font-medium text-gray-700 mb-2">
                                Confirm Password *
                            </label>
                            {{ form.password2 }}
                            {% if form.password2.errors %}
                                <p class="mt-1 text-sm text-red-600">{{ form.password2.errors.0 }}</p>
                            {% endif %}
                        </div>
                    </div>

                    <!-- Terms & Conditions -->
                    <div class="flex items-start">
                        <input type="checkbox" required class="mt-1 rounded border-gray-300 text-blue-500 focus:ring-blue-500">
                        <span class="ml-2 text-sm text-gray-600">
                            I agree to the <a href="#" class="text-blue-600 hover:text-blue-700">Terms of Service</a> and 
                            <a href="#" class="text-blue-600 hover:text-blue-700">Privacy Policy</a>
                        </span>
                    </div>

                    <!-- Submit Button -->
                    <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center gap-2">
                        <i data-lucide="user-plus" class="h-5 w-5"></i>
                        <span>Create Account</span>
                    </button>
                </div>
            </form>

            <!-- Divider -->
            <div class="relative my-6">
                <div class="absolute inset-0 flex items-center">
                    <div class="w-full border-t border-gray-300"></div>
                </div>
                <div class="relative flex justify-center text-sm">
                    <span class="px-2 bg-white text-gray-500">OR</span>
                </div>
            </div>

            <!-- Login Link -->
            <div class="text-center">
                <p class="text-gray-600">Already have an account? 
                    <a href="{% url 'dashboard:login' %}" class="text-blue-600 hover:text-blue-700 font-semibold">Sign in</a>
                </p>
            </div>
        </div>

        <!-- Footer -->
        <div class="text-center mt-6 text-white text-sm">
            <p>&copy; 2026 EduPortal. All rights reserved.</p>
        </div>
    </div>

    <script>
        lucide.createIcons();
    </script>
</body>
</html>
```

## 8. Updated Base Template (dashboard/templates/base.html)

Update the logout button and user menu section:

```html
<!-- In the user menu dropdown, update the logout link: -->
<a href="{% url 'dashboard:logout' %}" class="flex items-center gap-2 p-2 hover:bg-gray-50 text-red-600">
    <i data-lucide="log-out" class="h-4 w-4"></i>
    <span>Log out</span>
</a>

<!-- Update the user name display to use actual user data: -->
<span class="text-sm font-medium">{{ request.user.get_full_name|default:request.user.username }}</span>
<span class="text-xs text-gray-500">{{ request.user.get_role_display }}</span>
```

## 9. Admin Configuration (dashboard/admin.py)

```python
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

@admin.register(User)
class UserAdmin(BaseUserAdmin):
    """Admin configuration for custom User model"""
    list_display = ['username', 'email', 'first_name', 'last_name', 'role', 'is_staff', 'is_active']
    list_filter = ['role', 'is_staff', 'is_active', 'date_joined']
    search_fields = ['username', 'email', 'first_name', 'last_name']
    
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Role Information', {'fields': ('role', 'phone', 'date_of_birth', 'profile_picture')}),
    )
    
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ('Role Information', {'fields': ('role', 'email', 'first_name', 'last_name')}),
    )
```

## 10. Create Demo Users (management command)

Create: `dashboard/management/commands/create_demo_users.py`

```python
from django.core.management.base import BaseCommand
from dashboard.models import User

class Command(BaseCommand):
    help = 'Create demo users for testing'

    def handle(self, *args, **kwargs):
        # Create Admin User
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser(
                username='admin',
                email='admin@eduportal.com',
                password='admin123',
                first_name='Dr. Sarah',
                last_name='Johnson',
                role='admin'
            )
            self.stdout.write(self.style.SUCCESS('Admin user created'))

        # Create Teacher User
        if not User.objects.filter(username='teacher').exists():
            User.objects.create_user(
                username='teacher',
                email='teacher@eduportal.com',
                password='teacher123',
                first_name='Prof. Michael',
                last_name='Chen',
                role='teacher'
            )
            self.stdout.write(self.style.SUCCESS('Teacher user created'))

        # Create Student User
        if not User.objects.filter(username='student').exists():
            User.objects.create_user(
                username='student',
                email='student@eduportal.com',
                password='student123',
                first_name='Emily',
                last_name='Rodriguez',
                role='student'
            )
            self.stdout.write(self.style.SUCCESS('Student user created'))

        self.stdout.write(self.style.SUCCESS('All demo users created successfully!'))
```

## Setup Instructions

1. **Create the folder structure:**
```bash
mkdir -p dashboard/management/commands
touch dashboard/management/__init__.py
touch dashboard/management/commands/__init__.py
```

2. **Run migrations:**
```bash
python manage.py makemigrations
python manage.py migrate
```

3. **Create demo users:**
```bash
python manage.py create_demo_users
```

4. **Run the development server:**
```bash
python manage.py runserver
```

5. **Access the application:**
- Login: http://localhost:8000/login/
- Register: http://localhost:8000/register/

## Demo Credentials

- **Admin:** username: `admin` | password: `admin123`
- **Teacher:** username: `teacher` | password: `teacher123`
- **Student:** username: `student` | password: `student123`

## Security Features

✅ **Django Authentication Framework**
✅ **Password Hashing (PBKDF2)**
✅ **CSRF Protection**
✅ **Login Required Decorators**
✅ **Role-based Access Control**
✅ **Session Management**
✅ **Password Validation**
✅ **Secure Logout**

The authentication system is now complete with secure login, registration, and role-based dashboard access!
