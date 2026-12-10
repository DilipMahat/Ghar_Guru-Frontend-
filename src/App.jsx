import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import PlaceholderPage from "./pages/PlaceholderPage";
import ProtectedRoute from "./components/common/ProtectedRoute";
import SiteBackground from "./components/common/SiteBackground";

function App() {
  return (
    <>
      {/* Moving background behind every page */}
      <SiteBackground />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Auth mode="signup" />} />
        <Route path="/login" element={<Auth mode="login" />} />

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
