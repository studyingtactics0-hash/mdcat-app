import TestEngine from "@/components/testengine";
import { nutritionQuestions } from "@/data/biology/nutrition";

export default function Page() {
  return (
    <TestEngine
      questions={nutritionQuestions}
      title="Digestion Test 5"
      subject="Biology"
      chapter="digestion"
      timeLimit={105}
      questionCount={105}
    />
  );
}