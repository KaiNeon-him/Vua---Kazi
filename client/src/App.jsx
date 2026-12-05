import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import JobDetail from './pages/JobDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import MyApplications from './pages/MyApplications';
import ApplyJob from './pages/ApplyJob';
import EmployerDashboard from './pages/EmployerDashboard';
import PostJob from './pages/PostJob';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/apply/:id" element={<ProtectedRoute roles={['job_seeker']}><ApplyJob /></ProtectedRoute>} />
            <Route path="/applications" element={<ProtectedRoute roles={['job_seeker']}><MyApplications /></ProtectedRoute>} />
            <Route path="/applications/:id" element={<ProtectedRoute roles={['job_seeker']}><JobDetail /></ProtectedRoute>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/employer" element={<ProtectedRoute roles={['employer','admin']}><PostJob /></ProtectedRoute>} />
            <Route path="/employer/dashboard" element={<ProtectedRoute roles={['employer','admin']}><EmployerDashboard /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          </Routes>
        </main>
        <footer className="border-t border-gray-200 bg-white mt-auto">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-500 text-sm">
            Vua Kazi &middot; Job search and applications &middot; MIT License
          </div>
        </footer>
      </div>
    </AuthProvider>
  );
}
