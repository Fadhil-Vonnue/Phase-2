import useDocumentTitle from "../../utils/useDocumentTitle";
import "./login2.css";
import { useNavigate } from "react-router";
function Login() {
    const navigate = useNavigate();
    function routeProjects(e: React.SubmitEvent) {
        e.preventDefault();
        navigate("/projects");
    }
    useDocumentTitle("Login Page");
    return (
        <>
            <div className="bg">
                {/* <h2>Login</h2> */}
                <div className="loginModal">
                    <div className="loginBox">
                        <h2>Welcome Back!</h2>
                        <form onSubmit={routeProjects} className="loginForm">
                            <label htmlFor="login-email">Email Address</label>
                            <input type="email" id="login-email" />
                            <label htmlFor="login-password">Password</label>
                            <input type="password" id="login-password" />
                            <div className="loginBottom">
                                <div>
                                    <input type="checkbox" id="rememberMe" />
                                    <label htmlFor="rememberMe">
                                        Remember Me
                                    </label>
                                </div>
                                <span className="accent forgotPassword">
                                    Forgot Password?
                                </span>
                            </div>
                            <input type="submit" />
                        </form>
                        <div className="loginSignUp">
                            <span>Don't have an account?</span>
                            <span className="accent">Sign up</span>
                        </div>
                    </div>
                    {/* <div className="loginHero"></div> */}
                </div>
            </div>
        </>
    );
}

export default Login;
