import { Link } from "react-router";

const NotFoundPage = () => {
	return (
		<>
			<h1>404 – Page not found</h1>
			<p>The page you are looking for doesn't exist.</p>
			<Link to="/" className="btn btn-primary">
				Back to start
			</Link>
		</>
	);
};

export default NotFoundPage;