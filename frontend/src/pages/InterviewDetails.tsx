import Footer from "../components/Footer";
import InterviewDocuments from "../components/InterviewDocuments";
import InterviewHeader from "../components/InterviewHeader";
import InterviewMeta from "../components/InterviewMeta";
import InterviewTimeline from "../components/InterviewTimeline";
import Navbar from "../components/navbar";

const InterviewDetails = () => {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        <section className="mx-auto max-w-5xl space-y-8 px-6 py-12">
          <InterviewHeader />
          <InterviewMeta />
          <InterviewTimeline />
          <InterviewDocuments />
        </section>
      </main>

      <Footer />
    </>
  );
};

export default InterviewDetails;