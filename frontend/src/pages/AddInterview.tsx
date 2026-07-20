import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import InterviewForm from "../components/InterviewForm";

const AddInterview = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <section className="mx-auto max-w-5xl px-6 py-12">
          <h1 className="text-4xl font-bold text-slate-900">
            Share Your Interview Experience
          </h1>

          <p className="mt-3 text-slate-600">
            Help your juniors by sharing your interview journey.
          </p>

          <div className="mt-10">
            <InterviewForm/>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default AddInterview;