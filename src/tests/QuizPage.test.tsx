import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import QuizPage from "../pages/QuizPage";

vi.mock("../hooks/useQuestions", () => ({
  useQuestions: () => ({
    isLoading: false,
    isError: false,
    error: null,
    data: {
      responseCode: 0,
      questions: [
        {
          question: "2 + 2?",
          correctAnswer: "4",
          answers: ["3", "4", "5", "6"],
        },
        {
          question: "Capital of France?",
          correctAnswer: "Paris",
          answers: ["Paris", "Rome", "Oslo", "Bern"],
        },
      ],
    },
  }),
}));
const renderQuizPage = () => {
  render(
    <MemoryRouter>
      <QuizPage />
    </MemoryRouter>,
  );
};

describe("QuizPage", () => {
  it("increases the score when the correct answer is clicked", async () => {
    const user = userEvent.setup();
    renderQuizPage();

    expect(screen.getByText(/Score: 0/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "4" }));
    expect(screen.getByText(/Score: 1/)).toBeInTheDocument();
  });

  it("keeps the score and shows Next question after a wrong answer", async () => {
    const user = userEvent.setup();
    renderQuizPage();

    await user.click(screen.getByRole("button", { name: "3" }));
    expect(screen.getByText(/Score: 0/)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Next question" }),
    ).toBeInTheDocument();
  });
});
