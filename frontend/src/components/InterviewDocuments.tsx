import { FileText } from "lucide-react";

const documents = [
  "Offer Letter.pdf",
  "Interview Screenshot.png",
];

const InterviewDocuments = () => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Supporting Documents
      </h2>

      <div className="mt-6 space-y-4">
        {documents.map((doc) => (
          <button
            key={doc}
            className="flex w-full items-center gap-4 rounded-2xl border border-slate-200 p-4 text-left transition hover:border-blue-500"
          >
            <FileText className="text-blue-600" />
            <span>{doc}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default InterviewDocuments;