import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../Assest/logoo.png";
import "../styles/LoginPage.css"; // can reuse the same CSS

export default function SignupPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleSignup = async () => {
        if (!name) return setMessage("Please enter your name");
        if (!email) return setMessage("Please enter your email");
        if (!password) return setMessage("Please enter your password");

        try {
            const response = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                setMessage("Signup successful! Redirecting to login...");
                setTimeout(() => navigate("/login"), 2000); // redirect after 2s
            } else {
                setMessage(data.error || "Signup failed");
            }
        } catch (err) {
            console.error(err);
            setMessage("Server error");
        }
    };

    return (
        <div className="login-wrapper">
            <div className="login-container">
                <img src={logo} alt="fruitsNspices logo" />
                <h2>Signup</h2>
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button onClick={handleSignup}>Signup</button>
                {message && <div style={{ color: "red" }}>{message}</div>}
                <p>
                    Already have an account?{" "}
                    <span onClick={() => navigate("/login")}>Login</span>
                </p>
            </div>
        </div>
    );
}
