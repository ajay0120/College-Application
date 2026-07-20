import BasicInfo from "./BasicInfo";
import InterviewRounds from "./InterviewRounds";
import PreviewCard from "./PreviewCard";
import QuestionsSection from "./QuestionSections";
import SubmitSection from "./SubmitSection";
import TipsSection from "./TipsSection";


const InterviewForm = () => {
  return (
    <div className="space-y-8">
      <BasicInfo />

      <InterviewRounds />

      <QuestionsSection />

      <TipsSection />

      <PreviewCard />

      <SubmitSection />
    </div>
  );
};

export default InterviewForm;