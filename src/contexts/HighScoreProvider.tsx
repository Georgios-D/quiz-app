import { useEffect, useState, type ReactNode } from "react";
import { HighScoreContext } from "./HighScoreContext";
import type { HighScore } from "../types/Quiz";

export const HighScoreProvider = ({ children }: { children: ReactNode }) => {
	const [highScores, setHighScores] = useState<HighScore[]>(() => {
		const saved = localStorage.getItem("highScores");
		return saved ? (JSON.parse(saved) as HighScore[]) : [];
	});

	useEffect(() => {
		localStorage.setItem("highScores", JSON.stringify(highScores));
	}, [highScores]);

	const addHighScore = (entry: HighScore) => {
		setHighScores([...highScores, entry]);
	};

	return (
		<HighScoreContext.Provider value={{ highScores, addHighScore }}>
			{children}
		</HighScoreContext.Provider>
	);
};