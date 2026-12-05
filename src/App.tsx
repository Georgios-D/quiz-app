import Container from "react-bootstrap/Container";
import QuizPage from "./pages/QuizPage";
import { Route, Routes } from "react-router";
import StartPage from "./pages/StartPage";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ToastContainer } from "react-toastify";
import "./assets/scss/App.scss";
import ResultPage from "./pages/ResultPage";
import HighScoresPage from "./pages/HighScoresPage";

function App() {
  return (
    <div id="App">
      <Container className="py-4">
        <Routes>
          <Route path="/" element={<StartPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/highscores" element={<HighScoresPage />} />
        </Routes>
      </Container>

      <ReactQueryDevtools />
      <ToastContainer theme="colored" />
    </div>
  );
}

export default App;
