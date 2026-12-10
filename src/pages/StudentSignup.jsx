import Navbar from "../components/common/Navbar";
import SignupForm from "../components/auth/SignupForm";

function StudentSignup() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-lg px-4 py-10 sm:py-14">
        <SignupForm role="student" />
      </div>
    </main>
  );
}

export default StudentSignup;
