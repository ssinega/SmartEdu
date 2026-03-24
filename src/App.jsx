import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';

// Layouts
import { StudentLayout, TeacherLayout, AdminLayout } from './components/layouts/RoleLayouts';

// Public Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import BrowseCourses from './pages/student/BrowseCourses';
import MyCourses from './pages/student/MyCourses';
import CourseDetails from './pages/student/CourseDetails';
import QuizPage from './pages/student/QuizPage';
import AssignmentPage from './pages/student/AssignmentPage';
import ProgressPage from './pages/student/ProgressPage';

// Teacher Pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import CreateCourse from './pages/teacher/CreateCourse';
import TeacherCourseManagement from './pages/teacher/CourseManagement';
import StudentPerformance from './pages/teacher/StudentPerformance';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import AdminCourseManagement from './pages/teacher/CourseManagement'; // Re-using teacher management for UI consistency
import Analytics from './pages/admin/Analytics';

const AppContent = () => {
  const { user, logout } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={!user ? <LoginPage /> : <Navigate to={`/${user.role}`} />} />
      <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to={`/${user.role}`} />} />

      {/* Student Routes */}
      <Route path="/student/*" element={
        user?.role === 'student' ? (
          <StudentLayout user={user} onLogout={logout}>
            <Routes>
              <Route index element={<StudentDashboard />} />
              <Route path="browse" element={<BrowseCourses />} />
              <Route path="courses" element={<MyCourses />} />
              <Route path="course/:id" element={<CourseDetails />} />
              <Route path="quiz/:id" element={<QuizPage />} />
              <Route path="assignment/:id" element={<AssignmentPage />} />
              <Route path="progress" element={<ProgressPage />} />
            </Routes>
          </StudentLayout>
        ) : <Navigate to="/login" />
      } />

      {/* Teacher Routes */}
      <Route path="/teacher/*" element={
        user?.role === 'teacher' ? (
          <TeacherLayout user={user} onLogout={logout}>
            <Routes>
              <Route index element={<TeacherDashboard />} />
              <Route path="create" element={<CreateCourse />} />
              <Route path="courses" element={<TeacherCourseManagement />} />
              <Route path="performance" element={<StudentPerformance />} />
            </Routes>
          </TeacherLayout>
        ) : <Navigate to="/login" />
      } />

      {/* Admin Routes */}
      <Route path="/admin/*" element={
        user?.role === 'admin' ? (
          <AdminLayout user={user} onLogout={logout}>
            <Routes>
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="courses" element={<AdminCourseManagement />} />
              <Route path="analytics" element={<Analytics />} />
            </Routes>
          </AdminLayout>
        ) : <Navigate to="/login" />
      } />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
