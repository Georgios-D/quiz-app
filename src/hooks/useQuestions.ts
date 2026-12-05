import { useQuery } from "@tanstack/react-query";
import { getQuestions } from "../services/TriviaAPI";
import { decodeHtml } from "../utils/decodeHtml";
import { shuffle } from "../utils/shuffle";
import type { QuizQuestion, TriviaQuestion } from "../types/Quiz";

const toQuizQuestion = (q: TriviaQuestion): QuizQuestion => {
  const correctAnswer = decodeHtml(q.correct_answer);
  const incorrectAnswers = q.incorrect_answers.map((a) => decodeHtml(a));

  return {
    question: decodeHtml(q.question),
    correctAnswer,
    answers: shuffle([correctAnswer, ...incorrectAnswers]),
  };
};
export const useQuestions = (
  amount: number,
  category: number,
  difficulty: string,
) => {
  return useQuery({
    queryKey: ["questions", amount, category, difficulty],
    queryFn: async () => {
      const data = await getQuestions(amount, category, difficulty);
      return {
        responseCode: data.response_code,
        questions: data.results.map((q) => toQuizQuestion(q)),
      };
    },
  });
};
