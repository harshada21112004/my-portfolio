
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, LogIn } from "lucide-react";

function AdminLogin() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const response = await fetch(
                "https://my-portfolio-backend-g766.onrender.com/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Login failed");
            }

            sessionStorage.setItem("adminToken", result.token);

            navigate("/admin/dashboard");

        } catch (error) {
            setError(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="admin-login-section">

            <div className="admin-login-card">

                <div className="admin-login-icon">
                    <LockKeyhole size={35} />
                </div>

                <h1>
                    Admin <span className="accent">Login</span>
                </h1>

                <p>Sign in to manage your portfolio messages.</p>

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>

                    <div className="admin-input">
                        <Mail size={18} />
                        <input
                            type="email"
                            placeholder="Enter admin email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <label>Password</label>

                    <div className="admin-input">
                        <LockKeyhole size={18} />
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p className="admin-error">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Signing in..." : "Login"}
                        {!loading && <LogIn size={18} />}
                    </button>

                </form>

            </div>

        </section>
    );
}

export default AdminLogin;
