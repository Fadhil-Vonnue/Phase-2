import { Link } from "react-router";
import "./NotFound.css";

function NotFound() {
    return (
        <div className="notFound">
            <div className="notFoundContent">
                <span className="notFoundCode">404</span>

                <h1>Page Not Found</h1>

                <p>Sorry, the page you're looking for doesn't exist.</p>

                <Link to="/projects" className="homeButton">
                    Go back to Projects
                </Link>
            </div>
        </div>
    );
}

export default NotFound;
