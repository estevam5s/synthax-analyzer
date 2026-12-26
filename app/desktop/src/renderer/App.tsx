import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './services/authStore';
import LoginPage from './pages/login/LoginPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import ComplexityPage from './pages/complexity/ComplexityPage';
import GraphsPage from './pages/graphs/GraphsPage';
import PerformancePage from './pages/performance/PerformancePage';
import OptimizerPage from './pages/optimizer/OptimizerPage';
import TutorialsPage from './pages/tutorials/TutorialsPage';
import ExercisesPage from './pages/exercises/ExercisesPage';
import LibraryPage from './pages/library/LibraryPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/complexity" element={<ProtectedRoute><ComplexityPage /></ProtectedRoute>} />
        <Route path="/graphs" element={<ProtectedRoute><GraphsPage /></ProtectedRoute>} />
        <Route path="/performance" element={<ProtectedRoute><PerformancePage /></ProtectedRoute>} />
        <Route path="/optimizer" element={<ProtectedRoute><OptimizerPage /></ProtectedRoute>} />
        <Route path="/tutorials" element={<ProtectedRoute><TutorialsPage /></ProtectedRoute>} />
        <Route path="/exercises" element={<ProtectedRoute><ExercisesPage /></ProtectedRoute>} />
        <Route path="/library" element={<ProtectedRoute><LibraryPage /></ProtectedRoute>} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

export default App;
