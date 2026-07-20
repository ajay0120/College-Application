import Footer from "../components/Footer";
import FilterBar from "../components/FilterBar";
import InterviewCard from "../components/InterviewCard";
import Navbar from "../components/navbar";
import SearchBar from "../components/SearchBar";

const Interviews = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">

        <section className="mx-auto max-w-7xl px-6 py-20">

          <h1 className="text-center text-5xl font-black text-slate-900">
            Interview Experiences
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-slate-600">
            Browse real interview experiences shared by BVRIT seniors.
          </p>

          <div className="mt-12">
            <SearchBar />
            <FilterBar />
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            <InterviewCard />
            <InterviewCard />
            <InterviewCard />
            <InterviewCard />
            <InterviewCard />
            <InterviewCard />

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
};

export default Interviews;