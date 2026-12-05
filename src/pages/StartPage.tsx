import { useForm, type SubmitHandler } from "react-hook-form";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import type { QuizSettings } from "../types/Quiz";
import { useNavigate } from "react-router";

const categories = [
  { id: 9, name: "General Knowledge" },
  { id: 17, name: "Science & Nature" },
  { id: 21, name: "Sports" },
  { id: 22, name: "Geography" },
  { id: 23, name: "History" },
];

const StartPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuizSettings>();
  const navigate = useNavigate();
  const onSubmit: SubmitHandler<QuizSettings> = (data) => {
    console.log(data);
    navigate(
      `/quiz?amount=${data.amount}&category=${data.category}&difficulty=${data.difficulty}`
    );
  };
  return (
    <>
      <h1>Start a quiz</h1>
      <p>Choose category, difficulty and number of questions.</p>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Form.Group className="mb-3" controlId="category">
          <Form.Label>Category</Form.Label>
          <Form.Select
            {...register("category", {
              required: "Choose a category",
              valueAsNumber: true,
            })}
          >
            <option value="">-- Choose --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </Form.Select>
          {errors.category && (
            <Form.Text className="text-danger">
              {errors.category.message}
            </Form.Text>
          )}
        </Form.Group>
        <Form.Group className="mb-3" controlId="difficulty">
          <Form.Label>Difficulty</Form.Label>
          <Form.Select
            {...register("difficulty", { required: "Choose a difficulty" })}
          >
            <option value="">-- Choose --</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </Form.Select>
          {errors.difficulty && (
            <Form.Text className="text-danger">
              {errors.difficulty.message}
            </Form.Text>
          )}
        </Form.Group>
        <Form.Group className="mb-3" controlId="amount">
          <Form.Label>Number of questions</Form.Label>
          <Form.Control
            type="number"
            {...register("amount", {
              required: "Enter a number",
              valueAsNumber: true,
              min: { value: 1, message: "At least 1 question" },
              max: { value: 50, message: "At most 50 questions" },
            })}
          />
          {errors.amount && (
            <Form.Text className="text-danger">
              {errors.amount.message}
            </Form.Text>
          )}
        </Form.Group>
        <Button type="submit">Start quiz</Button>
      </Form>
    </>
  );
};

export default StartPage;
