
import React, { useState } from "react";
import { Link, useNavigate} from "react-router-dom";



export const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {
      const response = await fetch("http://localhost:9000/api/auth/login", {
        method: "POST",
        headers: { 
            "Content-Type": "application/json"
         },

        body: JSON.stringify({ email, password }),
      }
    
    );
      const data = await response.json();

      if(!response.ok){
        setMessage("Login Failed");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "currentUser", JSON.stringify(data.user)
      );

      setMessage("Login Successful");

navigate(`/welcome/${encodeURIComponent(data.user.name)}`);

        } catch (error) {
            setMessage("Unable to connect to the server.")
        } finally {
            setLoading(false);
        }

    };

    return (
        <div className = "auth-container">
            <div className = "auth-card">
            <h1 className="auth-brand">FootPrint</h1>
            <h2>Welcome Back!</h2>
            <p>Login to your Account</p>

            <form onSubmit={handleLogin}>
                <label htmlFor="Email">Email:</label>
                <input 
                    id="Email" 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                />

                <label htmlFor="Password">Password:</label>
                <input 
                    id="Password" 
                    type="password" 
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                 />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"} 
                </button>
            </form>

            {message && (<p className="auth-message" role = "alert">{message}</p>)}

            <p>Don't have an account?{" "}
            <Link to="/register">Create an Account!</Link>
            </p>
            <p>
             Don't want to sign in?
            </p>
            <Link to="/guest">View as Guest</Link>

        </div>
        </div>
    );
};
