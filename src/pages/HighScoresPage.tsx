import Table from "react-bootstrap/Table";
import { useHighScores } from "../hooks/useHighScores";

const HighScoresPage = () => {
	const { highScores } = useHighScores();

	const topTen = [...highScores].sort((a, b) => b.score - a.score).slice(0, 10);

	if (topTen.length === 0) {
		return <p>No high scores yet. Play a quiz and save your result!</p>;
	}

	return (
		<>
			<h1>High scores</h1>
			<Table striped>
				<thead>
					<tr>
						<th>#</th>
						<th>Name</th>
						<th>Score</th>
						<th>Date</th>
					</tr>
				</thead>
				<tbody>
					{topTen.map((entry, i) => (
						<tr key={entry.date}>
							<td>{i + 1}</td>
							<td>{entry.name}</td>
							<td>
								{entry.score} / {entry.total}
							</td>
							<td>{new Date(entry.date).toLocaleDateString()}</td>
						</tr>
					))}
				</tbody>
			</Table>
		</>
	);
};

export default HighScoresPage;