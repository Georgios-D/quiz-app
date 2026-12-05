export interface TriviaQuestion {
  category: string;
  type: string;
  difficulty: string;
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

export interface TriviaResponse {
  response_code: number;
  results: TriviaQuestion[];
}

export interface QuizSettings {
  amount: number;
  category: number;
  difficulty: string;
}

export interface QuizQuestion {
  question: string;
  correctAnswer: string;
  answers: string[];
}

export interface HighScore {
  name: string;
  score: number;
  total: number;
  date: string;
}