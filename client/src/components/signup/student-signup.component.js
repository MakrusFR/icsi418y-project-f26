
import React, { useState } from "react";
import { createStaticHandler, Link } from "react-router-dom";

export const StudentSignup = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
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
                name: `${firstName} ${lastName}`,
                email,
                password,
                role: "student"
          })
        
        });
    
        const data = await response.json();
    
        if(!response.ok) {
            setMessage(data.message || "Registration failed");
            return;
        }
    
        setSuccess(true);
        setMessage("Student account created successfully! You can log in now.");
            } catch (error) {
                setMessage("Unable to connect to the server. Please try again.")
            } finally {
                setLoading(false);
            }
        };


    return (
        <div className = "auth-container">
            <div className = "auth-card">
            <h2>Student Account Registration</h2>
            <p>Create your FootPrint student account today!</p>

            <form onSubmit={handleRegister}>
                <label htmlFor="firstName">First Name:</label>
                <input 
                    id="firstName" 
                    value={firstName} 
                    type="text" 
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                />

                <label htmlFor="lastName">Last Name:</label>
                <input 
                    id="lastName" 
                    value ={lastName} 
                    type="text" 
                    onChange = {(e) => setLastName(e.target.value)}
                    required
                />

                <label htmlFor="email">Email:</label>
                <input 
                    id="email" 
                    namtypee="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label htmlFor="password">Password:</label>
                <input 
                    id="password" 
                    type="password" 
                    value={password}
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

            {message && <p clasName="auth-message" role = "alert">{message}</p>}
            {success && <Link to = "/">Go to Login</Link>}

            {success && <Link to = "/">Go to Login</Link>}

            <p>Already have an account?</p>
            <Link to="/">Login</Link>

            <br />

            <Link to="/register">Back to Register</Link>
            </div>
        </div>
    );
};
