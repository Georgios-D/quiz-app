import type { QuizQuestion } from "../types/Quiz";

export const calculateScore = (questions: QuizQuestion[], userAnswers: string[]) => {
	return questions.filter((q, i) => q.correctAnswer === userAnswers[i]).length;
};