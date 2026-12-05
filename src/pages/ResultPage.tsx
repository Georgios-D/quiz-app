import { Link, useLocation, useNavigate } from "react-router";
import Alert from "react-bootstrap/Alert";
import type { QuizQuestion } from "../types/Quiz";
import { calculateScore } from "../utils/calculateScore";
import ListGroup from "react-bootstrap/ListGroup";
import { useForm, type SubmitHandler } from "react-hook-form";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { toast } from "react-toastify";
import { useHighScores } from "../hooks/useHighScores";

interface ResultState {
  questions: QuizQuestion[];
  userAnswers: string[];
}

const ResultPage = () => {
  const { state } = useLocation() as { state: ResultState | null };
  const { addHighScore } = useHighScores();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ name: string }>();

  if (!state) {
    return (
      <Alert variant="info">
        No results to show. <Link to="/">Start a quiz</Link>
      </Alert>
    );
  }

  const score = calculateScore(state.questions, state.userAnswers);
  const total = state.questions.length;
  const onSubmit: SubmitHandler<{ name: string }> = (data) => {
    addHighScore({
      name: data.name,
      score,
      total,
      date: new Date().toISOString(),
    });
    toast.success("Saved to high scores!");
    navigate("/highscores");
  };

  return (
    <>
      <h1>Results</h1>
      <p className="fs-4">
        You got {score} of {total} right!
      </p>
      <ListGroup className="mb-4">
        {state.questions.map((q, i) => {
          const userAnswer = state.userAnswers[i];
          const isCorrect = userAnswer === q.correctAnswer;

          return (
            <ListGroup.Item
              key={q.question}
              variant={isCorrect ? "success" : "danger"}
            >
              <div className="fw-bold">
                {i + 1}. {q.question}
              </div>
              <div>Your answer: {userAnswer}</div>
              {!isCorrect && <div>Correct answer: {q.correctAnswer}</div>}
            </ListGroup.Item>
          );
        })}
      </ListGroup>
      <Form onSubmit={handleSubmit(onSubmit)} className="mb-4">
        <Form.Group className="mb-2" controlId="name">
          <Form.Label>Save your result</Form.Label>
          <Form.Control
            placeholder="Your name"
            {...register("name", {
              required: "Enter your name",
              maxLength: { value: 20, message: "At most 20 characters" },
            })}
          />
          {errors.name && (
            <Form.Text className="text-danger">{errors.name.message}</Form.Text>
          )}
        </Form.Group>
        <Button type="submit" variant="success">
          Save
        </Button>
      </Form>
      <Link to="/" className="btn btn-primary">
        Play again
      </Link>
    </>
  );
};

export default ResultPage;
