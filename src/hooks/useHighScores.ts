import { useContext } from "react";
import { HighScoreContext } from "../contexts/HighScoreContext";

export const useHighScores = () => {
	const context = useContext(HighScoreContext);
	if (!context) {
		throw new Error("useHighScores must be used inside HighScoreProvider");
	}
	return context;
};