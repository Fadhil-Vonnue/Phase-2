import { useContext } from "react";
import useDocumentTitle from "../../utils/useDocumentTitle";
import "./login2.css";
import { useNavigate } from "react-router";
import { AuthContext } from "../../AuthContext";
function Login() {
    const context = useContext(AuthContext);
    const navigate = useNavigate();
    async function formHandle(e: React.SubmitEvent) {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const formData = new FormData(form);

        const formValues = {
            ...(Object.fromEntries(formData.entries()) as unknown as {
                email: string;
                password: string;
            }),
            rememberMe: formData.has("rememberMe"),
        };

        const result = await fetch(`${import.meta.env.VITE_URL}/login`, {
            method: "POST",
            body: JSON.stringify({
                email: formValues.email,
                password: formValues.password,
                rememberMe: formValues.rememberMe,
            }),
            headers: { "Content-Type": "application/json" },
        });
        console.log(result);
        const body = await result.json();
        if (body.token && body.userData)
            context?.login(body.token, body.userData, formValues.rememberMe);
        if (result.status !== 200) {
            navigate("/login");
            return;
        }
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
                        <form onSubmit={formHandle} className="loginForm">
                            <label htmlFor="login-email">Email Address</label>
                            <input type="email" name="email" id="login-email" />
                            <label htmlFor="login-password">Password</label>
                            <input
                                type="password"
                                name="password"
                                id="login-password"
                            />
                            <div className="loginBottom">
                                <div>
                                    <input
                                        type="checkbox"
                                        name="rememberMe"
                                        id="rememberMe"
                                    />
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
