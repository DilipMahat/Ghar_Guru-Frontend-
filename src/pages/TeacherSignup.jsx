import Navbar from "../components/common/Navbar";
import SignupForm from "../components/auth/SignupForm";

function TeacherSignup() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-lg px-4 py-10 sm:py-14">
        <SignupForm role="teacher" />
      </div>
    </main>
  );
}

export default TeacherSignup;
