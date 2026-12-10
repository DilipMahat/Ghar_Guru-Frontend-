import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import DashboardPlaceholder from "./pages/DashboardPlaceholder";
import StudentDashboard from "./pages/student/StudentDashboard";
import ChooseRole from "./pages/ChooseRole";
import StudentSignup from "./pages/StudentSignup";
import TeacherSignup from "./pages/TeacherSignup";
import PlaceholderPage from "./pages/PlaceholderPage";
import ProtectedRoute from "./components/common/ProtectedRoute";
import GuestRoute from "./components/common/GuestRoute";
import SiteBackground from "./components/common/SiteBackground";
import SignupToast from "./components/common/SignupToast";

function App() {
  return (
    <>
      {/* Moving background behind every page */}
      <SiteBackground />
      <SignupToast />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<GuestRoute><ChooseRole /></GuestRoute>} />
        <Route path="/signup/student" element={<GuestRoute><StudentSignup /></GuestRoute>} />
        <Route path="/signup/teacher" element={<GuestRoute><TeacherSignup /></GuestRoute>} />
        <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />

        {/* One dashboard per role */}
        <Route path="/student" element={<ProtectedRoute roles={["student"]}><StudentDashboard /></ProtectedRoute>} />
        <Route path="/teacher" element={<ProtectedRoute roles={["teacher"]}><DashboardPlaceholder role="teacher" /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><DashboardPlaceholder role="admin" /></ProtectedRoute>} />

        {/* Only for signed-in users */}
        <Route
          path="/study-notes"
          element={
            <ProtectedRoute>
              <PlaceholderPage title="Study Notes" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/practice-questions"
          element={
            <ProtectedRoute>
              <PlaceholderPage title="Practice Questions" />
            </ProtectedRoute>
          }
        />
        <Route
          path="/online-tests"
          element={
            <ProtectedRoute>
              <PlaceholderPage title="Online Tests" />
            </ProtectedRoute>
          }
        />

        {/* Open to everyone */}
        <Route path="/faqs" element={<PlaceholderPage title="FAQs" />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
