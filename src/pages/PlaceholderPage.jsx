import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

function PlaceholderPage({ title }) {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h1 className="text-4xl font-extrabold text-white">{title}</h1>
        <p className="mt-4 text-lg text-slate-300">This page is coming soon.</p>
      </section>

      <Footer />
    </main>
  );
}

export default PlaceholderPage;
