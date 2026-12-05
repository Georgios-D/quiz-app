import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link, NavLink } from "react-router";

const Navigation = () => {
	return (
		<Navbar bg="dark" data-bs-theme="dark" expand="sm">
			<Container>
				<Navbar.Brand as={Link} to="/">
					Quiz
				</Navbar.Brand>
				<Navbar.Toggle aria-controls="main-nav" />
				<Navbar.Collapse id="main-nav">
					<Nav className="ms-auto">
						<Nav.Link as={NavLink} to="/" end>
							Start
						</Nav.Link>
						<Nav.Link as={NavLink} to="/highscores">
							High scores
						</Nav.Link>
					</Nav>
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default Navigation;