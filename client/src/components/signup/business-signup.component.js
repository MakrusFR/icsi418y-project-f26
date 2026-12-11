
import React, { useState} from "react";
import { Link } from "react-router-dom";

export const BusinessSignup = () => {

    const [companyName, setCompanyName] = useState("");
    const [CompanyEmail, setCompanyEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
            e.preventDefault();
    
            setMessage("");
            setSuccess(false);
    
            if(password !== confirmPassword){
                setMessage("Passwords do not match.");
                return;
            }
    
            setLoading(true);
            
            try{
                const response = await fetch("http://localhost:9000/api/auth/register", {
            method: "POST",
            headers: { 
                "Content-Type": "application/json"
             },
    
            body: JSON.stringify({ 
                name: companyName,
                email: CompanyEmail,
                password, 
                role: "employer"
          })
    
        });
    
        const data = await response.json();
    
        if(!response.ok) {
            setMessage(data.message || "Registration failed");
            return;
        }
    
        setSuccess(true);
        setMessage("Business Account created successfully! You can log in now.");
            } catch (error) {
                setMessage("Unable to connect to the server. Please try again.")
            } finally {
                setLoading(false);
            }
        };

    return (
        <div className="auth-container">
            <div className="auth-card">
            <h2>Business Account Registration</h2>
            <p>Create your FootPrint business account</p>

            <form onSubmit={handleRegister}>
                <label htmlFor="companyName">Company Name:</label>
                <input 
                    id="companyName" 
                    value={companyName} 
                    type="text" 
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                    />

                <label htmlFor="companyEmail">Company Email:</label>
                <input 
                    id="companyEmail" 
                    value={CompanyEmail} 
                    type="email" 
                    onChange={(e) => setCompanyEmail(e.target.value)}
                    required
                    />

                <label htmlFor="password">Password:</label>
                <input 
                    id="password" 
                    value={password} 
                    type="password" 
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                    />

                <label htmlFor="confirmPassword">Confirm Password:</label>
                <input 
                    id="confirmPassword" 
                    value={confirmPassword} 
                    type="password" 
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    />

                <button type="submit" disabled = {loading}>
                    {loading ? "Create Account..." : "Create Account"}
                </button>
            </form>
                
             {message && <p className = "auth-message" role = "alert">{message}</p>}
             {success && <Link to = "/">Go to Login</Link>}


            <p>Already have an account?</p>
            <Link to="/">Login</Link>

            <br />

            <p><Link to="/register">Back to Register</Link></p>
            </div>
        </div>
    );
};
