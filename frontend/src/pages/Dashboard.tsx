import Footer from "../components/Footer";
import Navbar from "../components/navbar";
import ProfileCard from "../components/ProfileCard";
import QuickActions from "../components/QuickActions";
import Stats from "../components/Stats";

const Dashboard = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">

        <section className="mx-auto max-w-7xl px-6 py-16">

          <h1 className="text-5xl font-black text-slate-900">
            Welcome Back 👋
          </h1>

          <p className="mt-4 text-lg text-slate-600">
            Manage your interview experiences and profile.
          </p>

          <div className="mt-12">
            <ProfileCard />
          </div>

          <div className="mt-12">
            <QuickActions />
          </div>

          <div className="mt-12">
            <Stats />
          </div>

        </section>

      </main>

      <Footer />
    </>
  );
};

export default Dashboard;