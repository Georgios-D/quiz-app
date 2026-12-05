import { describe, it, expect } from "vitest";
import { calculateScore } from "../utils/calculateScore";
import type { QuizQuestion } from "../types/Quiz";

const questions: QuizQuestion[] = [
	{ question: "2 + 2?", correctAnswer: "4", answers: ["3", "4", "5", "6"] },
	{ question: "Capital of France?", correctAnswer: "Paris", answers: ["Paris", "Rome", "Oslo", "Bern"] },
	{ question: "Color of the sky?", correctAnswer: "Blue", answers: ["Red", "Blue", "Green", "Pink"] },
];

describe("calculateScore", () => {
	it("returns 3 when all answers are correct", () => {
		expect(calculateScore(questions, ["4", "Paris", "Blue"])).toBe(3);
	});

	it("returns 0 when no answers are correct", () => {
		expect(calculateScore(questions, ["3", "Rome", "Red"])).toBe(0);
	});

	it("counts only the correct answers", () => {
		expect(calculateScore(questions, ["4", "Rome", "Blue"])).toBe(2);
	});
});