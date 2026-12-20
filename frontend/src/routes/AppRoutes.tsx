
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Terms from "../pages/Terms/Terms";
import Navbar from "../components/layout/Navbar";
import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import ResumeBuilder from "../pages/ResumeBuilder/ResumeBuilder";
import ResumePreview from "../pages/ResumePreview/ResumePreview";
import Templates from "../pages/Templates/Templates";
import ATSChecker from "../pages/ATSChecker/ATSChecker";
import AIImprovement from "../pages/AIImprovement/AIImprovement";
import AIImprovementHistory from "../pages/AIImprovementHistory/AIImprovementHistory";
import ATSHistory from "../pages/ATSHistory/ATSHistory";
import Profile from "../pages/Profile/Profile";
import Settings from "../pages/Settings/Settings";
import Feedback from "../pages/Feedback/Feedback";
import AdminDashboard from "../pages/AdminDashboard/AdminDashboard";
import AdminUsers from "../pages/AdminUsers/AdminUsers";
import NotFound from "../pages/NotFound/NotFound";

import ProtectedRoute from "../components/ProtectedRoute";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/resume-builder" element={<ResumeBuilder />} />
            <Route path="/resume-preview" element={<ResumePreview />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/ats" element={<ATSChecker />} />

            <Route
              path="/ai-improvement"
              element={<AIImprovement />}
            />

            <Route
              path="/ai-improvement-history"
              element={<AIImprovementHistory />}
            />

            <Route
              path="/ats-history"
              element={<ATSHistory />}
            />

            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/feedback" element={<Feedback />} />

            {/* Admin Routes */}
            <Route
              path="/admin-dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="/admin-users"
              element={<AdminUsers />}
            />
          </Route>

          {/* Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
};

export default AppRoutes;
