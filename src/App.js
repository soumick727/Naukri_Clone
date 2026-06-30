import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './Pages/auth/LoginPage';
import SignupPage from './Pages/auth/SignUpPage';
import EmployeeDashboard from './Pages/employee/Dashboard';
import HiringManagerDashboard from './Pages/hiringManager/Dashboard';
import ProfilePage from './Pages/account/ProfilePage';
import UpdateProfilePage from './Pages/account/UpdateProfilePage';
import AccountSettingsPage from './Pages/account/AccountSettingsPage';
import NotificationsPage from './Pages/account/NotificationsPage';
import PrivacySecurityPage from './Pages/account/PrivacySecurityPage';
import HelpSupportPage from './Pages/account/HelpSupportPage';
import { getCurrentUser } from './Services/authService';

function ProtectedRoute({ role, children }) {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/employee/dashboard"
            element={
              <ProtectedRoute role="employee">
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/hiring-manager/dashboard"
            element={
              <ProtectedRoute role="hiringManager">
                <HiringManagerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/update"
            element={
              <ProtectedRoute>
                <UpdateProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <AccountSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/privacy"
            element={
              <ProtectedRoute>
                <PrivacySecurityPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/help"
            element={
              <ProtectedRoute>
                <HelpSupportPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
 