import { Link, useSearchParams, useNavigate } from "react-router";
import { useQuestions } from "../hooks/useQuestions";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import { calculateScore } from "../utils/calculateScore";

const QuizPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const amount = Number(searchParams.get("amount"));
  const category = Number(searchParams.get("category"));
  const difficulty = searchParams.get("difficulty") ?? "easy";
  const { data, isLoading, isError, error } = useQuestions(
    amount,
    category,
    difficulty,
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  if (isLoading) {
    return <Spinner animation="border" />;
  }

  if (isError) {
    return (
      <Alert variant="danger">
        Could not load questions: {error.message}{" "}
        <Link to="/">Back to start</Link>
      </Alert>
    );
  }

  if (!data || data.responseCode === 1 || data.questions.length === 0) {
    return (
      <Alert variant="warning">
        Not enough questions for these settings.{" "}
        <Link to="/">Try fewer questions</Link>
      </Alert>
    );
  }
  const question = data.questions[currentIndex];
  const selected = userAnswers[currentIndex];

  const handleAnswer = (answer: string) => {
    if (selected) return;
    setUserAnswers([...userAnswers, answer]);
  };
  const handleNext = () => {
    setCurrentIndex(currentIndex + 1);
  };
  const handleFinish = () => {
    navigate("/result", {
      state: { questions: data.questions, userAnswers },
    });
  };

  const score = calculateScore(data.questions, userAnswers);
  const isLastQuestion = currentIndex === data.questions.length - 1;

  const getVariant = (answer: string) => {
    if (!selected) return "outline-primary";
    if (answer === question.correctAnswer) return "success";
    if (answer === selected) return "danger";
    return "outline-secondary";
  };

  return (
    <>
      <h1>Quiz</h1>
      <p className="text-muted">
        Question {currentIndex + 1} of {data.questions.length} · Score: {score}
      </p>
      <h2 className="h4 mb-3">{question.question}</h2>

      <div className="d-grid gap-2 mb-3">
        {question.answers.map((answer) => (
          <Button
            key={answer}
            variant={getVariant(answer)}
            onClick={() => handleAnswer(answer)}
          >
            {answer}
          </Button>
        ))}
      </div>

      {selected && !isLastQuestion && (
        <Button onClick={handleNext}>Next question</Button>
      )}

      {selected && isLastQuestion && (
        <Button variant="success" onClick={handleFinish}>
          See results
        </Button>
      )}
    </>
  );
};

export default QuizPage;
