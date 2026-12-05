import axios from "axios";
import type {TriviaResponse} from "../types/Quiz";

const instance = axios.create({
  baseURL: "https://opentdb.com/",
  timeout: 5000,
});

export const getQuestions = async (
    amount: number,
    category: number,
    difficulty: string
    
) => {
    const res = await instance.get<TriviaResponse>(
        `api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=multiple`
    );
    return res.data;
};