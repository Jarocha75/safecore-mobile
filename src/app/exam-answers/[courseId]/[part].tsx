import { useLocalSearchParams } from "expo-router";

import ExamAnswerPartScreen from "@/components/screens/ExamAnswerPartScreen";

export default function ExamAnswerPart() {
  const { courseId, part } = useLocalSearchParams<{
    courseId: string;
    part: string;
  }>();
  return <ExamAnswerPartScreen courseId={courseId} part={part} />;
}
