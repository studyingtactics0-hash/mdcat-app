import TestEngine from "@/components/testengine";
import { nutritionQuestions } from "@/data/biology/nutrition";

export default function Page() {
  return (
    <TestEngine
      questions={nutritionQuestions}
      title="Digestion Test 3"
      subject="Biology"
      chapter="digestion"
      timeLimit={25}
      questionCount={25}
    />
  );
}