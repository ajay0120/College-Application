import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import LoginCard from "../components/auth/LoginCard";
import DashboardPreview from "../components/auth/DashboardPreview";

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-sky-50 to-blue-100">

      {/* Background Blur */}

      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-blue-300/20 blur-3xl" />

      {/* Header */}

      <header className="relative z-10 flex items-center justify-between px-8 py-6">

        <h1 className="text-2xl font-bold text-slate-900">
          CollegeConnect
        </h1>

        <Link
          to="/"
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-4 py-2 backdrop-blur transition hover:bg-white"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

      </header>

      {/* Content */}

      <section className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl items-center gap-16 px-6 py-10">

        {/* Left */}

        <div className="flex flex-1 justify-center">
          <LoginCard />
        </div>

        {/* Right */}

        <div className="hidden flex-1 lg:block">
          <DashboardPreview />
        </div>

      </section>

    </main>
  );
}