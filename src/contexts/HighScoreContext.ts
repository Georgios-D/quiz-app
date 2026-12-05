import { createContext } from "react";
import type { HighScore } from "../types/Quiz";

export interface HighScoreContextType {
	highScores: HighScore[];
	addHighScore: (entry: HighScore) => void;
}

export const HighScoreContext = createContext<HighScoreContextType | null>(null);