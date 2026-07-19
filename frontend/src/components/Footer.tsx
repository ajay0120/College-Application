import { Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">

        <div>
          <h3 className="text-xl font-bold text-slate-900">
            BVRIT InterviewHub
          </h3>

          <p className="mt-2 text-sm text-slate-600">
            Helping BVRIT students prepare smarter through shared interview experiences.
          </p>
        </div>

        <div className="flex items-center gap-5">
          {/* <a
            href="#"
            className="rounded-xl border border-slate-200 p-3 transition hover:border-blue-500 hover:text-blue-600"
          >
            <Github size={20} />
          </a>

          <a
            href="#"
            className="rounded-xl border border-slate-200 p-3 transition hover:border-blue-500 hover:text-blue-600"
          >
            <Linkedin size={20} />
          </a> */}

          <a
            href="#"
            className="rounded-xl border border-slate-200 p-3 transition hover:border-blue-500 hover:text-blue-600"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      <div className="border-t border-slate-200 py-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} BVRIT InterviewHub. Built for BVRIT Students.
      </div>
    </footer>
  );
};

export default Footer;